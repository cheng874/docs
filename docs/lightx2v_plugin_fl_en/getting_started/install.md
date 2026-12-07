# Install

Four steps: the host framework, the plugin, FlagGems for your chip, and — only for multi-rank runs — FlagCX. Every command below is taken from `README.md` or `Dockerfile_ppu_flagos`.

## 1. Install LightX2V

Follow the upstream instructions for your chip. The reference image installs it from source with a pinned commit and *without* letting its requirements file override the vendor torch stack:

```{code-block} shell
git clone --recursive https://github.com/ModelTC/LightX2V.git
cd LightX2V
git reset --hard 00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a
git submodule update --init --recursive

# keep the torch stack from the platform image
grep -vE '^(sgl-kernel|torch|torchvision|torchaudio)([<=>].*)?$' requirements.txt \
    > /tmp/requirements.no-torch.txt
pip install --no-cache-dir -r /tmp/requirements.no-torch.txt
pip install --no-cache-dir -e . --no-deps
```

## 2. Install the plugin

From the plugin repository root:

```{code-block} shell
pip install -e .
# or, for a non-editable install
pip install .
```

The install has no runtime dependencies to resolve, so `--no-deps` changes nothing; the reference Dockerfile uses it anyway to guarantee that the LightX2V environment is left untouched.

## 3. Install FlagGems for your chip

FlagGems ships per-chip builds. Select the extra that matches your hardware:

```{code-block} shell
pip install "flag_gems[nvidia]"       # or [ascend], [cambricon], [metax], [musa], ...
```

After this, `import flag_gems` should report a device:

```{code-block} shell
python -c "import flag_gems; print(flag_gems.device, getattr(flag_gems, 'vendor_name', '?'))"
```

```{note}
If your platform image already contains a customized FlagGems build, skip this step. `Dockerfile_ppu_flagos` exposes the install as a build argument for that case: `INSTALL_FLAGGEMS=0`, or `FLAGGEMS_SPEC=<a specific wheel or VCS spec>` to pin a build.
```

## 4. Optional: install FlagCX from source

FlagCX has no universal pip wheel; the upstream method is a source build. The reference Dockerfile keeps it behind a build argument, defaulting to off:

```{code-block} shell
git clone --recursive --branch main https://github.com/flagos-ai/FlagCX.git
cd FlagCX
pip install -v . --no-build-isolation
```

Skip this on a single card, or if the platform image already registers the `flagcx` torch backend. Without it, the plugin falls back to the vendor-native collective (see [How the plugin works](../overview/how-plugin-works.md)).

## 5. Verify the installation

The same self-check the Dockerfile runs at the end of the build:

```{code-block} shell
python - <<'PY'
import torch
print("torch:", torch.__version__)

try:
    import flag_gems
    print("flag_gems:", getattr(flag_gems, "__version__", "unknown"))
    print("flag_gems.device:", getattr(flag_gems, "device", None))
    print("flag_gems.vendor:", getattr(flag_gems, "vendor", None))
except Exception as e:
    print("flag_gems import failed:", repr(e))

try:
    import flagcx
    print("flagcx import: OK")
except Exception as e:
    print("flagcx import failed:", repr(e))

import lightx2v_fl
print("lightx2v-plugin-FL import: OK")
PY
```

A healthy install prints `flag_gems.device` with a real device name and ends with the plugin's registration line:

```{code-block} text
[lightx2v-fl] FlagOS backend registered (PLATFORM=flagos).
```

If instead you see `flag_gems import failed: …`, the plugin is installed but will run entirely on torch reference implementations.

## Building the reference container

`Dockerfile_ppu_flagos` builds a complete image: pinned LightX2V, plugin in editable mode, import self-check, and a `CMD` that imports the plugin before LightX2V — the fallback activation path baked into the image.

| Build argument | Default | Effect |
|---|---|---|
| `LIGHTX2V_REPO` | `https://github.com/ModelTC/LightX2V.git` | Host framework source |
| `LIGHTX2V_REF` | `00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a` | Pinned commit |
| `INSTALL_FLAGGEMS` | `1` | Install FlagGems; `0` keeps a preinstalled vendor build |
| `FLAGGEMS_SPEC` | `flag_gems` | Pip spec to install when `INSTALL_FLAGGEMS=1` |
| `INSTALL_FLAGCX` | `0` | Build FlagCX from source inside the image |
| `FLAGCX_REPO` | `https://github.com/flagos-ai/FlagCX.git` | FlagCX source |
| `FLAGCX_REF` | `main` | FlagCX branch |

```{code-block} shell
docker build -f Dockerfile_ppu_flagos \
    --build-arg INSTALL_FLAGGEMS=0 \
    --build-arg INSTALL_FLAGCX=0 \
    -t lightx2v-flagos:ppu .
```
