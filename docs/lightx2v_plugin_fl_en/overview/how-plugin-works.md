# How the plugin works

Activation happens in two stages that are easy to confuse: the *plugin* has to be registered, and the *device* has to be resolvable when `PLATFORM=flagos` is read. This page walks both, then the two selection mechanisms that follow — torch device detection and collective backend selection — and finally the optional aten patch.

## One entry point: `register()`

Everything the plugin contributes is wired by a single idempotent function, `lightx2v_fl.register()`:

```{code-block} python
def register() -> None:
    global _REGISTERED
    if _REGISTERED:
        return

    # 1. Device -> PLATFORM_DEVICE_REGISTER (staging table, consumed before merge)
    from . import device

    # 2. Operators -> the *final* lightx2v registries
    from .ops import register_ops
    register_ops()

    # 3. Optional global aten patching (LIGHTX2V_FL_GLOBAL_GEMS=1)
    if os.getenv("LIGHTX2V_FL_GLOBAL_GEMS", "0").lower() in ("1", "true"):
        from .enable import enable_global_flaggems
        enable_global_flaggems()

    _REGISTERED = True
```

`register_ops()` simply imports the four op modules, whose `@*_REGISTER` decorators run as an import side effect:

```{code-block} python
def register_ops() -> None:
    from . import attn   # @ATTN_WEIGHT_REGISTER("flagos_flash_attn")
    from . import mm     # @MM_WEIGHT_REGISTER("flagos" / "flagos-fp8" / "flagos-int8")
    from . import norm   # @RMS_WEIGHT_REGISTER("flagos_rms_norm") / @LN_WEIGHT_REGISTER("flagos_layer_norm")
    from . import rope   # @ROPE_REGISTER("flagos_rope")
```

The package calls `register()` for you on import, unless `LIGHTX2V_FL_AUTO_REGISTER=0`:

```{code-block} python
if os.getenv("LIGHTX2V_FL_AUTO_REGISTER", "1").lower() in ("1", "true"):
    try:
        register()
    except Exception as exc:
        logger.warning(f"[lightx2v-fl] auto-register skipped: {exc}")
```

The `try/except` is deliberate: a partially installed environment must still be able to `import lightx2v_fl` without taking LightX2V down with it.

## Activation path 1 — entry point (preferred)

`pyproject.toml` exposes an entry point in the group `lightx2v.platform_plugins`:

```{code-block} toml
[project.entry-points."lightx2v.platform_plugins"]
flagos = "lightx2v_fl:register"
```

Once LightX2V scans that group inside `set_ai_device()` — the change proposed in [the upstream design note](../development/upstream-entrypoint-hook.md), not yet in `ModelTC/LightX2V` — `pip install lightx2v-plugin-fl` becomes sufficient: no source edits, no manual import, no ordering rules.

```{warning}
As of plugin 0.1.0 the upstream hook has not landed. Installing the package is therefore *not* enough on its own; use the import-order path below until the hook is accepted.
```

## Activation path 2 — import order (works today)

Import the plugin before LightX2V:

```{code-block} python
import lightx2v_fl   # noqa: F401  — registers device + ops
import lightx2v      # now loads with PLATFORM=flagos already resolvable
```

Used from the command line, the same thing is achieved by making sure `lightx2v_fl` is imported at process start — for example from the launch script or a `sitecustomize`-style shim — before `lightx2v.infer` runs.

## The registry snapshot gotcha

`lightx2v/utils/registry_factory.py` builds the framework-facing tables by **copying** the platform staging tables at import time:

```{code-block} python
ATTN_WEIGHT_REGISTER.merge(PLATFORM_ATTN_WEIGHT_REGISTER)
MM_WEIGHT_REGISTER.merge(PLATFORM_MM_WEIGHT_REGISTER)
RMS_WEIGHT_REGISTER.merge(PLATFORM_RMS_WEIGHT_REGISTER)
LN_WEIGHT_REGISTER.merge(PLATFORM_LAYERNORM_WEIGHT_REGISTER)
ROPE_REGISTER.merge(PLATFORM_ROPE_REGISTER)
```

`merge()` is a one-shot snapshot, not a live view. Anything written into a `PLATFORM_*` table *after* that line exists in the staging table but is invisible to the framework. In the current load order:

```{code-block} text
import lightx2v
 └─ lightx2v_platform.set_ai_device
      ├─ from lightx2v_platform import *        # devices -> PLATFORM_DEVICE_REGISTER
      ├─ set_ai_device()                        # looks up "flagos"
      └─ from lightx2v_platform.ops import *    # in-tree op branches -> PLATFORM_* op tables
 └─ lightx2v.utils.registry_factory           # merge() snapshots PLATFORM_* tables
```

a plugin imported at the top of the user script is already too late for the staging tables — `registry_factory` has snapshotted them.

The plugin sidesteps this by splitting its registrations by *consumer*:

- **Operators** are registered straight into the final tables (`lightx2v.utils.registry_factory.ATTN_WEIGHT_REGISTER`, `MM_WEIGHT_REGISTER`, `RMS_WEIGHT_REGISTER`, `LN_WEIGHT_REGISTER`, `ROPE_REGISTER`). Those tables are ordinary dictionaries and stay live for the whole process, so op registration is immune to the merge order.
- **The device** cannot take that shortcut: `set_ai_device()` resolves the platform through `PLATFORM_DEVICE_REGISTER`, which is a staging table consulted before any merge. It is therefore registered eagerly, as early as possible, and `PLATFORM=flagos` must be set for that lookup to succeed.

In practice, keep importing the plugin first. Op registration would survive a late import; the device lookup inside `set_ai_device()` would not, because it has already run by the time `import lightx2v` returns.

## Device detection

`_detect_torch_device()` answers one question: which torch device module should the plugin drive? It tries three sources in order:

1. `flag_gems.device` — FlagGems has already run its own `DeviceDetector` at import, so its answer is authoritative inside the FlagOS stack.
2. A direct probe of the torch device modules, so a capability check still works when `flag_gems` is not importable.
3. `"cuda"` as the last resort.

| Probe order | torch attribute | Reported device |
|---|---|---|
| 1 | `torch.cuda` | `cuda` (NVIDIA / AMD ROCm / Iluvatar / MetaX via cuda-compat) |
| 2 | `torch.mlu` | `mlu` (Cambricon) |
| 3 | `torch.npu` | `npu` (Ascend) |
| 4 | `torch.musa` | `musa` (Moore Threads) |
| 5 | `torch.xpu` | `xpu` (Intel / Kunlun) |

`FlagOSDevice.is_available()` is stricter than the detection: it returns `False` unless `flag_gems` imports *and* the detected torch device reports `is_available()`. With no FlagGems, `PLATFORM=flagos` is advertised as unavailable — which is the honest answer, because the backend would run entirely on torch reference code.

The class is registered twice, so `PLATFORM=fl` is accepted as a short alias:

```{code-block} python
@PLATFORM_DEVICE_REGISTER("flagos")
class FlagOSDevice:
    ...

PLATFORM_DEVICE_REGISTER._dict.setdefault("fl", FlagOSDevice)
```

## Collective backend selection

`init_parallel_env()` picks a `torch.distributed` backend and then pins the rank to a device (`rank % device_count()`). The selection is a three-step fall-through:

```{code-block} text
LIGHTX2V_FL_DISABLE_FLAGCX=1 ?
  yes -> vendor-native CCL for the detected device
  no  -> import flagcx
           ok   -> "cpu:gloo,<dev>:flagcx"   (CPU-side collectives stay on gloo)
           fail -> warn, then vendor-native CCL
```

| Detected device | Vendor-native backend |
|---|---|
| `cuda` | `nccl` |
| `npu` | `hccl` |
| `mlu` | `cncl` |
| `musa` | `mccl` |
| `xpu` | `ccl` |
| anything else | `nccl` |

Importing `flagcx` is what registers the `flagcx` `ProcessGroup` backend in torch, so the heterogeneous `cpu:gloo,<dev>:flagcx` form is only used after a successful import. The disable knob exists for environments where a vendor CCL is better validated than FlagCX — the plugin then behaves like an ordinary vendor backend for communication while still using FlagGems for compute.

## Global aten patching (optional)

LightX2V routes its heavy linear / attention / norm work through weight templates, which the plugin overrides. A model still issues plenty of *generic* torch ops — softmax, elementwise, reductions — that never reach a template. `enable_global_flaggems()` lowers those too, by calling `flag_gems.enable()` at the aten dispatch level:

```{code-block} shell
LIGHTX2V_FL_GLOBAL_GEMS=1 PLATFORM=flagos python lightx2v/infer.py ...
```

It is opt-in because it changes torch behaviour for the entire process, and it accepts an exclusion list for ops that regress on a given model or chip:

```{code-block} shell
LIGHTX2V_FL_GLOBAL_GEMS=1 LIGHTX2V_FL_GEMS_UNUSED=softmax,mean PLATFORM=flagos python lightx2v/infer.py ...
```

The list is passed straight through as `flag_gems.enable(unused=[...])`. If `flag_gems` cannot be imported, the function logs `[lightx2v-fl] cannot enable global FlagGems` and returns without raising.

This knob also changes how the unquantised linear path reaches FlagGems: `lightx2v_fl/ops/mm.py` implements `_linear()` as plain `F.linear`, on the assumption that the global patch has already lowered `linear`/`addmm`/`mm` to FlagGems kernels when the knob is on. With the knob off, `flagos` and `flagos-fp8`/`flagos-int8` still work, but their GEMM runs on torch.

## Failure containment

Three separate guards keep a degraded installation usable:

| Guard | Location | Behaviour |
|---|---|---|
| Auto-register | `lightx2v_fl/__init__.py` | Failure logs `auto-register skipped: …`; `import lightx2v_fl` still succeeds |
| FlagGems resolution | `ops/attn.py`, `ops/norm.py`, `ops/rope.py` | Imported inside `try/except`; the symbol stays `None` and the op uses torch |
| Per-call fallback | every `apply()` | A FlagGems exception is caught, a warning is emitted, and the torch reference runs |

The per-call row is what the runtime prints described in [Operators](../user_guide/operators.md) report: you can see, per op family, whether the FlagGems kernels or the torch fallback are actually running.
