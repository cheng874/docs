# Operator List

This page lists all operators registered in `conf/operators.yaml` (FlagGems-vllm source of truth). Operators are grouped by category; each entry shows the exported name and a one-line description from the registry.

FlagGems-vllm currently registers **254 operators** across the categories below. Operators are exported from the `flaggems_vllm` package and called directly (`flaggems_vllm.<op>()`); FlagGems-vllm does not register into PyTorch dispatch.

## Activation and Gating

| Operator | Description |
|----------|-------------|
| `silu_and_mul` | A custom operator in vLLM as activation function for SwiGLU. |
| `silu_and_mul_out` | A variant of `silu_and_mul` with an extra `out` argument. |
| `silu_and_mul_quant` | A fused operator that applies SiLU-and-multiply and quantizes the result to FP8 in one pass, or to INT8 on back ends without FP8 storage support (e.g. |
| `silu_and_mul_quant_out` | A variant of `silu_and_mul_quant` with an extra `out` argument; the output dtype picks FP8 storage, or INT8 where the back end has no FP8 storage support. |
| `silu_and_mul_with_clamp` | A custom operator in vLLM as activation function for SwiGLU. |
| `silu_and_mul_with_clamp_out` | A variant of `silu_and_mul_with_clamp` with an extra `out` argument. |

## Attention

| Operator | Description |
|----------|-------------|
| `chunk_gated_delta_rule_fwd` | The forward case for `ChunkGatedDeltaRuleFunction` with Flash Linear |
| `chunk_gated_delta_rule_fwd_intra_npu` | The intra-chunk stage of the gated delta rule for Ascend 950DT |
| `chunk_kda` | Kimi Delta Attention (KDA) prefill for vLLM inference, with sequence-first |
| `chunk_kda_fwd` | KDA prefill forward for vLLM inference. Chunked delta-rule attention over sequence-first Q/K/V with a log2 gate and a pre-sigmoided beta: the intra-chunk step picks a 32 or 64 token kernel per shape,… |
| `chunk_kda_fwd_intra` | KDA pre-WY causal QK scores and triangular inverse from cumulative log2 gates. |
| `chunk_kda_fwd_intra_token_parallel` | Forward-only token-parallel diagonal sub-blocks for Kimi Delta Attention. |
| `chunk_kda_fwd_with_cumulative_g` | KDA prefill forward for an already gated, chunk-local cumulative log2 gate and a pre-sigmoided beta, matching the vLLM inference entry of the same name. |
| `chunk_kda_scaled_dot_kkt_fwd` | Causal KDA KKT and QKT matrices from cumulative log2 gates. |
| `chunk_kda_with_fused_gate` | KDA prefill with fused softplus gate and 64-token chunks; V-first final state and aliased value output. |
| `chunk_kda_with_fused_gate_fwd` | KDA prefill with the softplus gate, the beta sigmoid and the chunk cumsum fused into the intra-chunk kernels. |
| `compute_slot_mappings` | Parallel slot-mapping computation for paged KV caches with Context Parallelism interleaving and trailing pad fill. |
| `concat_and_cache_mla` | Writes the latent and RoPE value into KV cache for Multi-head Latent Attention forward case. |
| `fused_kda_gate_beta` | KDA gate and beta activation in one pass: softplus gate scaled by A_log plus the sigmoid of the raw beta logits, both written as FP32 tensors for the chunked kernels. |
| `fused_kv_compress_norm_rope_insert_sparse_attn_cutedsl` | Compress overlapping four-token groups in the DeepSeek V4 paged state cache, |
| `fused_recurrent_gated_delta_rule` | Recurrent gated delta rule with [pool, HV, V, K] state, strided QKV, |
| `fused_recurrent_kda` | Kimi Delta Attention (KDA) decode for vLLM inference with key-wise gate |
| `fused_recurrent_kda_fwd` | Kimi-K3 / KimiLinear recurrent KDA forward with optional in-kernel bounded or |
| `fused_recurrent_kda_packed_decode` | Kimi-K3 / KimiLinear single-token packed post-conv KDA decode with fused QK |
| `fused_sigmoid_gating_delta_rule_update` | Fused sigmoid-gating recurrent delta-rule update (GDN and KDA) with |
| `gather_conv_state` | Stages the rows used by a batch out of the block-strided Kimi Delta |
| `gather_kda_state` | Gathers selected KDA/Mamba recurrent-state rows from a paged cache [N, *S] |
| `gdn_950dt_triton_ascend` | Gated delta rule for Ascend 950DT (A5 / arch35), triton-ascend only. |
| `gdn_w8a16` | Gated DeltaNet recurrence with dynamically quantized FP8 E4M3 or INT8 state, |
| `insert_context_kv` | Insert normalized DeepSeek V4 context KV into BF16, full FP8 or quantized paged caches through the existing fused query/KV operators. |
| `kda_gate_cumsum_triton` | Fused Triton replacement for the AscendC kda_gate_cumsum operator: |
| `kda_recoverssm_verify` | Verify one Kimi-K3 KDA speculative window per request against its checkpointed SSM state without modifying the checkpoint, and write per-token verify records (FP32 delta-rule correction u_t and the… |
| `kv_rmsnorm_rope_cache` | Fused KV RMSNorm + RoPE + paged-KV cache writeback: splits a fused KV |
| `lightning_attention` | MiniMax causal linear attention prefill with FP32 KV snapshots every 256 tokens. |
| `lightning_attention_decode` | MiniMax single-token decode with in-place updates to the selected KV cache slots. |
| `lightning_indexer` | Triton/TLE TND Lightning Indexer for Ascend and Hygon, aligned |
| `mega_mla` | Single-kernel Ascend 910B FlagTree TLE implementation of the fused |
| `megapreattention` | BF16 tensor-parallel AllGather and gated QKV projection with Gemma RMSNorm, interleaved MRoPE, and in-place paged KV insertion on PPU and MUSA. |
| `paged_kv_block_gather` | Gather paged KV blocks into contiguous sequence-major storage. |
| `paged_kv_block_gather_packed` | Gather a packed token window of BF16 indexer keys directly from a paged KV cache on MetaX. |
| `qsa_prepare` | Horizontally-fused Qwen4Exp QSA prepare: Gemma RMSNorm and MRoPE for the |
| `qsa_select_paged_prefill` | Select compressed QSA key groups for packed prefill queries from a paged |
| `quant_lightning_indexer` | Triton/TLE quantized INT8 TND Lightning Indexer for Ascend and Hygon, |
| `recompute_w_u_fwd` | Recomputes chunked WY representation outputs (w, u) and chunk-end gated |
| `reshape_and_cache` | Store the key/value token states into the pre-allcated kv_cache buffers of paged attention. |
| `reshape_and_cache_flash` | Store the key/value token states into the pre-allcated kv_cache buffers of paged attention. |
| `reshape_and_cache_flash_strided` | Write unquantized keys and values into independently strided paged cache views on Sunrise PTPU. |
| `scatter_conv_state` | Restores the staged rows back into the block-strided KDA |
| `scatter_kda_state` | Scatters [B, *S] KDA/Mamba recurrent states in place into a paged [N, *S] |
| `sparse_attn_sharedkv` | DeepSeekV4 shared-KV sparse attention in three modes: SWA (sliding |
| `triton_reshape_and_cache_flash` | In-place Flash 4D and head-major KV writes with ordinary or global E4M3 FP8 storage. |
| `triton_reshape_and_cache_flash_per_token_head_quant` | Quantize paged K and V per token and KV head, updating separate data and FP32 scale caches in place. |

## DeepSeek V4 Attention

| Operator | Description |
|----------|-------------|
| `build_flashinfer_mixed_sparse_indices` | Build decode-first mixed SWA and compressed sparse indices and per-token |
| `combine_topk_swa_indices` | Combines compressed top-k sparse attention indices with sliding-window attention indices |
| `compute_global_topk_indices_and_lens` | Converts local top-k sparse attention indices to global KV-cache indices and computes |
| `dequantize_and_gather_k_cache` | Dequantizes FP8 K-cache entries and gathers them into a BF16 tensor for DeepSeekV4 attention. |
| `dsv41_o_proj` | DeepSeek-V4.1 attention output projection (wo_a stage): inverse GPT-J |
| `fp8_einsum` | Block-scaled bhr,hdr->bhd contraction. Precisions: FP8 (NVIDIA Hopper, |
| `fp8_fp4_paged_mqa_logits` | Compute paged multi-query attention logits from FP8 queries against |
| `fused_deepseek_v4_kv_rope_insert` | DeepSeekV4 KV-only GPT-J RoPE and paged cache insertion. |
| `fused_deepseek_v4_qnorm_rope_kv_rope_full_cache_bf16_insert` | Apply optional per-head RMSNorm and GPT-J RoPE to DeepSeek V4 queries and insert rotated KV rows into a paged BF16 full cache. |
| `fused_deepseek_v4_qnorm_rope_kv_rope_full_cache_fp8_insert` | Horizontally-fused DeepseekV4-MLA full-cache path. |
| `fused_deepseek_v4_qnorm_rope_kv_rope_quant_insert` | Horizontally-fused DeepseekV4-MLA. |
| `fused_deepseek_v4_qnorm_rope_kv_rope_quant_insert_v2` | fused_deepseek_v4_qnorm_rope_kv_rope_quant_insert adapted |
| `fused_indexer_q_rope_quant` | Applies RoPE to sparse indexer Q, quantizes it to FP8 or MXFP4, and folds |
| `fused_q_kv_rmsnorm` | Applies RMSNorm to Q and KV tensors in a single fused kernel for DeepSeekV4 attention. |
| `fused_save_compress_norm` | DeepSeek V4.1 compressed-KV state saving, learned softmax pooling and |
| `hc_expand` | Expand each mHC input row into hc_mult identical streams while loading |
| `mhc_shifted_post_pre` | DSV4.1 shifted mHC boundary: applies the previous sublayer's post/comb |
| `pack_seq_triton` | Pack variable-length token sequences into a padded batched tensor. |
| `persistent_topk` | vLLM-compatible persistent topk decode. Triton implementation supporting |
| `select_candidate_blocks_cooperative` | DeepSeek-V4.1 decode candidate-block selection. Triton port of vLLM's |
| `split_kv_compress_norm_rope_insert_sparse_attn_cutedsl` | Compress 128 paged DeepSeek-V4 state rows into the caller's FP32 workspace, apply weighted RMSNorm and RoPE, and write packed or full KV cache. |
| `stage_deepseek_v4_mega_moe_inputs` | Stages DeepSeekV4 Mega-MoE inputs by quantizing hidden states to FP8 |
| `top_k_per_row_decode` | Triton top-K per row for DeepSeek V4 decode-phase token selection. |
| `unpack_seq_triton` | Unpack a packed sequence tensor back to its original variable-length form. |

## MHC (Manifold-Constrained Hyper-Connections)

| Operator | Description |
|----------|-------------|
| `hc_collapse` | BF16 hyperconnection streams reduced with FP32 pre-mix weights. |
| `hc_combine_norm` | Fuse optional HC sigmoid-gated residual combination with per-branch Gemma RMSNorm, |
| `hc_down_silu` | BF16 HC down projection with FP32 accumulation and SiLU after BF16 rounding. |
| `hc_gate_mix` | Average sigmoid-gated HC branches in FP32 and return the input dtype. |
| `hc_head_fused_kernel` | The head fusion kernel for MHC (Manifold-Constrained Hyper-Connections). |
| `hc_silu` | Apply SiLU to the FP32 input divided by HC and return the input dtype. |
| `hc_split_sinkhorn` | Splits the mHC mix coefficients into the pre/post gates and the comb matrix, then runs the Sinkhorn normalisation on the comb matrix. |
| `hc_split_sinkhorn_forward` | Computes a differentiable approximation of the Wasserstein distance (Optimal Transport) |
| `mhc_bwd` | The backward case for MHC (Manifold-Constrained Hyper-Connections). |
| `mhc_post` | Triton implementation of mHC Post operator (optimized v3). |
| `mhc_pre` | Triton implementation of mHC Pre operator (optimized v2). |
| `mhc_pre_broadcast` | Triton implementation of mHC Pre Broadcast operator (hc_mult=4). |
| `mhc_pre_norm_small` | Ascend small-row GLM5Next FP32-projection mHC Pre with BF16-premix RMSNorm. |

## MiniMax M3

| Operator | Description |
|----------|-------------|
| `fused_minimax_m3_qknorm_rope_kv_insert` | Fuse MiniMax M3 QK RMSNorm, NeoX RoPE and paged KV and index cache insertion. |
| `minimax_m3_sparse_attn` | MiniMax M3 block-sparse GQA prefill attention over packed paged KV |
| `minimax_m3_sparse_attn_decode` | MiniMax M3 block-sparse GQA decode attention; split-K over the selected |
| `minimax_qknorm_rope_cache` | MiniMax M3 Gemma RMSNorm, NeoX RoPE and separate paged cache insertion. |

## Sampling / Logit Processing

| Operator | Description |
|----------|-------------|
| `apply_min_p` | Filter logits in place using per-request minimum probability ratios. |
| `draft_watermarking_mask` | Deduplicate committed and draft contexts before watermark sampling. |
| `from_logits` | Capture the finite-logit support of active sampling rows: compact ascending |
| `gather_draft_sampled` | Gather logits-aligned draft tokens and positions for speculative verification. |
| `gather_sampler_output` | Pack and restore batch-sharded tokens, counts, and logprobs around vLLM all-gather. |

## Other Fused / Neural Network

| Operator | Description |
|----------|-------------|
| `add_rms_norm` | Add two inputs element-wise and apply Root Mean Square Layer Normalization. |
| `apply_bad_words` | Masks logits for tokens that would complete configured bad-word sequences. |
| `apply_grammar_bitmask` | Apply packed grammar bitmasks in place to the logits rows selected by a |
| `apply_logit_bias` | Apply allowed-token filtering, per-token logit biases, and minimum-length |
| `apply_repetition_penalties` | Modifies logit tensors in place to penalize tokens that have already appeared in the generated sequence. |
| `apply_rotary_pos_emb` | A method to incorporate positional information into the Transformer architecture. |
| `apply_thinking_budget` | Update reasoning-marker caches and force the budgeted end token. |
| `apply_trace_tokens` | Overwrite sampled tokens with request-specific trace tokens at the current decode step. |
| `bf16_paged_mqa_logits` | Compute multi-head weighted ReLU attention logits on paged BF16 KV cache. |
| `bf16_paged_mqa_prefill_logits` | Weighted BF16 paged MQA logits with per-query start and end bounds and whole-page skipping on MetaX C550. |
| `bucket_sort_topk` | A wrapper of the TLE version and the Triton version bucket-sort topk operation. |
| `cast_sigmoid` | Element-wise sigmoid with explicit output and compute dtype, used for vLLM grouped-topk gating scores. Precisions: FP16, BF16 and FP32. |
| `causal_conv1d_fn` | Causal depthwise conv1d prefill for vLLM continuous batching with |
| `causal_conv1d_update` | Causal depthwise conv1d decode for vLLM batched or variable-length |
| `chunk_kda_fwd_h` | Ascend prepared KDA H stage with resident FP32 VK state and BF16 snapshots. |
| `compressor` | Compressor operator of the Ascend sparse-attention indexer: projects the |
| `compute_topk_scores` | Collect sampled and top-k token scores and sampled-token ranks for vLLM. |
| `cooperative_topk` | Select exact top-k indices from FP32 logits through vLLM's in-place |
| `cross_entropy_loss` | Computes the cross entropy loss between input logits and target. |
| `dgeglu` | Gaussian Error Gated Linear Unit with GELU activation instead of sigmoid function. |
| `dreglu` | Rectified Gated Linear Unit is a variant of GLU that uses ReLU instead of |
| `dsv4_topk` | Selects and normalizes six dynamic experts for DeepSeek-V4 routing. |
| `dswiglu` | Swish-Gated Linear Unit, a variant of GLU with the Swish activation function. |
| `flash_attention_bsnd` | Ascend BSND FlashAttention with pure Triton/TLE and custom CANN TLE raw implementations (pure_tle, cann_fp32, cann_fp16_bm256). |
| `flash_attention_forward` | Forward pass of FlashAttention computing scaled dot-product attention. |
| `flash_attn_varlen_func` | Compute attention for sequences of variable lengths within a single batch. |
| `flash_attn_varlen_func_w8a8` | W8A8 variable-length FlashAttention-2 with FP16/BF16 output. Precisions: |
| `flash_attn_varlen_opt_func` | A variant of `flash_attn_varlen_func` that has `lse` as an optional parameter. |
| `flash_mla` | A variant of Multi-head Latent Attention (MLA). |
| `flash_mla_sparse_fwd` | Part of the FlashMLA. |
| `flash_mla_sparse_fwd_w8a8` | Sparse MLA decoding with per-token scales for 8-bit query and KV NoPE, floating-point RoPE, and a shared key/value cache. |
| `flash_mla_sparse_spatial_prefill` | BF16 paged sparse MLA prefill with a token union across four queries and per-query TopK multiplicity on MetaX C550. |
| `flash_mla_with_kvcache` | Dense and sparse Multi-head Latent Attention decoding with a paged KV cache. |
| `flash_mla_with_kvcache_w8a8` | Dense MLA decode with a per-token-scaled 8-bit CKV cache and backend-specific implementations. |
| `fp8_fp4_mqa_logits` | Compute weighted MQA logits with FP8 quantized Q and K tensors. |
| `fused_add_rms_norm` | Add two inputs element-wise and apply Root Mean Square Layer Normalization. |
| `fused_experts_impl` | An implementation of fused MoE. |
| `fused_indexer_k_norm` | GLM5Next indexer FP32 LayerNorm with FP32 weight and bias, followed by |
| `fused_kda_gate` | KDA gate activation with optional bias, softplus, and bounded sigmoid. |
| `fused_kda_gate_chunk_cumsum` | KDA gate activation followed by chunk-local inclusive prefix sums in log2 space. |
| `fused_marlin_moe_w4a16` | Fused mixture-of-experts computation with 4-bit weights and 16-bit |
| `fused_marlin_moe_w8a16` | Fused mixture-of-experts computation with 8-bit weights and 16-bit |
| `fused_mla_kv_concat` | Fused MLA KV concat: rotate the q/k pe parts (NeoX or interleaved) and |
| `fused_moe` | The generic interface for fused MoE. |
| `fused_moe_lora` | Apply expert- and adapter-specific LoRA updates to routed MoE outputs. |
| `fused_norm_rope` | DeepSeek-V3.2 (DSA) preprocessing in one launch: Q RMSNorm, KV RMSNorm plus |
| `fused_q` | Fuse MQA query RoPE and FP8 packing with indexer query RoPE, |
| `fused_q_cutedsl` | DeepSeek-V3.2 fused query path: quantizes the MQA NoPE part, applies RoPE |
| `fused_qk_norm_rope` | Applies RMSNorm to Q and K followed by rotary position embedding in place |
| `fused_qk_rmsnorm_rope_gate` | Fuses Q/K RMSNorm, NeoX partial rotary embedding and the Qwen-style |
| `gate_sigmoid_mul` | Applies the sigmoid output gate to Kimi-K3 MLA attention output. |
| `gather_block_tables` | Gathers per-request block-table rows selected by an index mapping into |
| `geglu` | Gaussian Error Gated Linear Unit with GELU activation instead of sigmoid function. |
| `gelu_and_mul` | An activation function for GeGLU. |
| `gemma4_fused_routing_kernel_triton` | Gemma 4 MoE top-k softmax routing with learned per-expert scales and padding. |
| `gemma_rms_norm` | RMSNorm variant used by the Gemma model family. Unlike standard RMSNorm, |
| `gptq_shuffle` | In-place GPTQ packed-weight column shuffle matching vLLM's |
| `grouped_gemma_rmsnorm` | Grouped Gemma RMS normalization with shared or per-group affine weights. |
| `indexer_epilogue` | Fused post-topk epilogue for the GLM lightning indexer: expands the |
| `instance_norm` | Apply Instance Normalization independently for each channel in every data sample within a batch. |
| `kpool_state_compress` | Dual-platform (Ascend/Hygon) v0/v1/v2 fused fast path for the GLM5 Next A3 indexer pre-compress sequence: writes each active token's full-resolution k/gate_score row into the paged compressor state… |
| `lora_expand` | Project grouped token rows through per-adapter LoRA B weights into output slices. |
| `mamba_mixer` | Triton implementation of the Mamba mixer operator for vLLM inference. |
| `mamba_mixer2` | NVIDIA, MThreads, T-Head, MetaX, Hygon and Ascend 910B Mamba2 convolution and SSM forward with |
| `matmul_persistent` | vLLM batch-invariant matmul for NVIDIA, Ascend, Hygon, Moore Threads and T-Head PPU accelerators. |
| `megagate` | Fuses BF16 router projection and model-specific DeepSeek/Qwen top-k |
| `megamhc` | BF16 MegaMHC for the DeepSeek-V4-Flash Normal post-to-pre path on |
| `mla_prefill` | Multi-head Latent Attention prefill over ragged batches with distinct qk and v head dimensions. |
| `moe_permute` | Stable vLLM 0.32 grouped-MoE token permutation implemented with Triton. |
| `moe_unpermute` | vLLM 0.32 NVIDIA CUDA/MUSA/PPU/MetaX/Hygon/Ascend MoE expert-output gather and FP32 fused weighted |
| `mrope` | Applies multi-modal rotary positional embeddings to query and key tensors, |
| `muse_spark_mul_tanh_soft_cap` | Computes soft_cap_temp * tanh(input * multiplier / soft_cap_temp) in fp32 |
| `ngram_compute_n_gram_ids` | Compute concatenated (offset) n-gram embedding ids for ragged prefill |
| `pad_trailing_draft_slots` | Pad trailing stale slot mappings in place for multi-module MTP. |
| `paged_scatter_triton` | Scatters token rows into paged caches by slot index in a single kernel, |
| `ple_conv` | Upstream-compatible Qwen4Exp PLE dilated short convolution. Writes |
| `ple_gate` | Fuses grouped RMS normalization and PLE gating for Qwen4Exp inference. Returns the gated value and its grouped RMS-normalized result. |
| `qsa_compress_groups_with_ratio` | Pools QSA raw-key groups across the compressor-state ring and current |
| `qsa_select_paged_decode` | QSA (Qwen4Exp / Qwen3.8-Flash-Next sparse attention) indexer decode-step |
| `qsa_sparse_paged_attention` | Computes sparse grouped-query attention over paged BF16 or FP8 KV caches |
| `quantize_and_insert_k_cache` | vLLM 0.32 DeepSeek V4 paged K-cache insertion on NVIDIA/MUSA/PPU/MetaX/Hygon |
| `reglu` | Rectified Gated Linear Unit is a variant of GLU that uses ReLU instead of the sigmoid function for gating. |
| `rejection_sample` | Ordinary chain speculative decoding rejection verification with residual and bonus sampling. |
| `skip_layer_norm` | An optimized operation used in Transformer models to improve performance |
| `sparse_attn_triton` | Sparse attention with attention-sink. |
| `swiglu` | Swish-Gated Linear Unit, a variant of GLU with the Swish activation function. |
| `top_k_per_row_prefill` | Triton top-K per row for DeepSeek V4 sparse attention prefill phase. |
| `top_k_top_p` | Per-row top-k / top-p filtering of [batch, vocab] sampling logits: masked |
| `triton_ihc_post` | iHC gated residual scatter with unfused FP32 multiply and addition. |
| `triton_ihc_pre` | iHC RMS-normalized FP32 gates and pre-gated channel reduction. |
| `triton_lighting_indexer_k_tiled_interface` | Part of FP8 MQA framework. It is currently not exposed as an operator for use. |
| `v2_apply_grammar_bitmask` | Apply packed vLLM V2 structured-output masks to logits in place. |
| `v2_apply_penalties` | Apply vLLM V2 sampling penalties to logits in place. |
| `v2_apply_temperature` | Scale vLLM V2 Ascend logits by per-request temperature in place. |
| `v2_gumbel_rng` | Triton Murmur3 hash and uniform draws for vLLM V2 Gumbel sampling on Ascend. |
| `v2_penalty_bincount` | Rebuild packed prompt bits and output counts for vLLM V2. |
| `vocab_parallel_embedding` | Gather the embedding rows owned by the current tensor-parallel rank and |
| `weight_norm` | Reparameterizes a module's weight tensor by decoupling its magnitude (g) |
| `weight_norm_interface` | Apply weight normalization to neural network layers, decoupling the magnitued |
| `weight_norm_interface_backward` | Computes the gradients for weight normalization during the backward pass. |

## Mixture of Experts (MoE)

| Operator | Description |
|----------|-------------|
| `dispatch_fused_moe_kernel` | Accelerates neural network training by combining token routing (dispatch/all-to-all communication), |
| `grouped_topk` | A specialized routing mechanism used in Mixture-of-Experts (MoE) models (like DeepSeek-V3/R1) |
| `megamoe_fp8_hygon` | BW1101 FP8 W8A8 expert-parallel MegaMoE with persistent CTA dispatch, fused expert projections and SwiGLU, HIP IPC, and ordered top-k combine. |
| `megamoe_int8` | Fused multi-rank expert-parallel W8A8 MegaMoE for Hygon accelerators, |
| `moe_align_block_size` | Aligns token distribution across experts to the requested block size. |
| `moe_align_block_size_triton` | Aligns the token distribution across experts to be compatible with block size |
| `moe_sum` | An implementation of Mixture of Experts (MoE) with sum-based aggregation |
| `topk_sigmoid` | Selects MoE experts using sigmoid scores and optional correction bias. Returns uncorrected weights with optional normalization and scaling and marks padded experts. |
| `topk_softmax` | Selects MoE experts using softmax scores and optional correction bias. Returns uncorrected weights with optional normalization and marks padded experts. |
| `topk_softplus_sqrt` | Fused softplus + sqrt + top-k selection and optional renormalization |

## Linear and Matrix

| Operator | Description |
|----------|-------------|
| `bmm_w8a8` | Channel-wise scaled signed INT8 batched matrix multiplication on PPU. |
| `grouped_matmul` | Grouped matrix multiplication of consecutive row groups for Ascend and Hygon. |
| `lora_shrink` | Project hidden states into each token's LoRA rank space and write the scaled results in place. |
| `marlin_gemm` | Marlin quantized GEMM supporting W4A16 chunked quantization for efficient inference with quantized weights and FP16/BF16 activations. |
| `mv` | Performs a matrix-vector product of the matrix `input` and the vector `vec`. |
| `outer` | Computes outer product of self and the input vector. |
| `run_kda_projection_overlap` | Kimi-K3 TP8 decode input projections on NVIDIA SM90, T-Head PPU, MThreads MUSA, MetaX, Hygon and Ascend, vLLM 0.32.0. |
| `try_low_latency_gemm` | Shape-selected low-latency BF16 GEMM for Kimi-K3 decode projections (x[M, K] @ weight[N, K].T with M <= 16). |
| `w8a8_block_matmul` | Matrix multiplication with block-wise scaled INT8 or FP8 activations and weights. |

## Quantization

| Operator | Description |
|----------|-------------|
| `act_quant_triton` | This is a fused operator. |
| `convert_fp8` | Element-wise conversion between FP16/BF16/FP32 and FP8 E4M3 cache storage with a scalar scale factor, matching vLLM's _C_cache_ops.convert_fp8. |
| `cp_gather_indexer_k_quant_cache` | This is a fused operator that gathers FP8 K cache values and scales. |
| `deep_gemm_fp8_o_proj` | DeepSeek-V4 attention output projection: inverse RoPE, group-wise FP8 quantization, block-wise FP8 einsum over the o-LoRA weights, then wo_b. |
| `fused_inv_rope_fp8_quant` | Apply inverse RoPE and group-wise quantization to attention output. |
| `fused_kimi_k3_mla_decode_q_concat_ds_mla_insert` | Concatenate Kimi-K3 decode queries and store scaled E4M3FN latent groups, four FP32 scales and the positional key in a 656-byte paged cache row. |
| `fused_kimi_k3_mla_key_concat_ds_mla_insert` | Build Kimi-K3 prefill full keys, optionally apply RoPE to Q in place, and insert latent keys into paged 656-byte E4M3FN MLA cache records. |
| `indexer_k_quant_and_cache` | This is a fused operator that quantizes K tensors and writes them into the FP8 KV cache. |
| `per_token_group_quant_fp8` | Function to perform per-token-group quantization on an input tensor `x`. |
| `per_token_quant_int8` | Quantize each input token to signed INT8 with a per-token FP32 scale, matching vLLM symmetric quantization and halfway-away-from-zero rounding. |
| `silu_and_mul_dynamic_int8_quant` | Fuse BF16 SwiGLU and symmetric per-token INT8 quantization on MetaX. |
| `silu_mul_per_token_group_quant_fp8_colmajor` | Fused SiLU times up projection and per-token group-128 FP8 |
| `swiglu_group_quant` | SwiGLU fused with block-wise FP8 quantization for Ascend 950DT |

## Reduction

| Operator | Description |
|----------|-------------|
| `bincount` | Count the frequency of each value in an array of non-negative integers. |
| `group_list_cumsum` | Computes expert token-count offsets (cumsum) for expert-parallel MoE |

## Math

| Operator | Description |
|----------|-------------|
| `beam_search_score` | Computes beam search scores by adding cumulative log probabilities with new token scores. |
| `beam_search_score_` | In-place version of beam search score computation. |
| `fused_indexer_weight_scale` | Scale floating-point indexer weights by FP32 query scales and a scalar. |
| `mul` | Multiplies `input` by `other`. |
| `mul_` | The in-place version of `mul()`. |

## Data Movement

| Operator | Description |
|----------|-------------|
| `fused_kimi_k3_mla_decode_q_concat_kv_cache_insert` | Concatenate Kimi-K3 decode queries and insert each valid token's latent key into the paged cache, optionally applying interleaved RoPE. Supports BF16 and FP16. |
| `fused_kimi_k3_mla_key_concat_kv_cache_insert` | Assemble per-head Kimi-K3 prefill keys and insert shared latent keys into the paged cache. Optionally rotate the query and key tails with interleaved RoPE. |
| `fused_kimi_k3_mla_kv_concat` | Copy Kimi-K3 NoPE keys and broadcast the shared PE component into a |
| `pad_indexer_heads` | Append zero heads to GLM5Next FP8 queries and per-head weights with bit-preserving copies. |
| `zero_block_ids` | Clears the KV cache pages of the requested block IDs for every layer, head group and virtual block split in one launch. |

## Sampling

| Operator | Description |
|----------|-------------|
| `get_num_sampled_and_rejected` | Update sampled and rejected token counts per request. |
| `gumbel_sample` | Stateless Murmur3 Gumbel-max sampling from logits for vLLM Model Runner V2, |

## Indexing

| Operator | Description |
|----------|-------------|
| `expand_pools_and_append_tail` | Expand identity-mapped history pools and append an incomplete token tail. |

## Distributed

| Operator | Description |
|----------|-------------|
| `fused_matmul_reduce_scatter` | Persistent TLE GEMM overlapped with hierarchical FlagCX reduce-scatter. |

## Linear Algebra

| Operator | Description |
|----------|-------------|
| `cutlass_scaled_mm` | Scaled matrix multiplication with per-tensor or per-token quantization scales. |
| `indexer_gemm_score` | Dual-platform (Ascend/Hygon) v0/v1/v2 GEMM-form scorer for the GLM lightning indexer: computes FP32 head-weighted query scores against a paged BF16 pool cache with causal and per-request visibility… |

## Pointwise

| Operator | Description |
|----------|-------------|
| `hc_combine` | Pure hyperconnection combine with optional FP32 sigmoid injection gating. |

## Flash Linear Attention (FLA)

| Operator | Description |
|----------|-------------|
| `fused_recurrent_gated_delta_rule_packed_decode` | vLLM 0.24.0 packed single-token gated delta rule decode. |

## Deep Sparse Attention (DSA)

| Operator | Description |
|----------|-------------|
| `sparse_flash_attention` | Ascend shared-KV MLA with the vLLM-Ascend SFA interface and tuple outputs. Supports a three-stage TLE Cube/Vector pipeline and a pure Triton implementation. |
| `sparse_mla_fwd_interface` | A generic interface for sparse MLA (Multi-head Latent Attention) for DeepSeek v3/v3.2. |

## RWKV

| Operator | Description |
|----------|-------------|
| `rwkv_ka_fusion` | Merges, aligns, and enhances features from different data sources or spatial directions |
| `rwkv_mm_sparsity` | Optimized, lossless sparse matrix multiplication in RWKV-7 models. |

## Maturity Breakdown

Each operator carries a `stages` field in `conf/operators.yaml` indicating its lifecycle stage:

- **stable**: 35 operators
- **beta**: 99 operators
- **alpha**: 120 operators

See [Features](../overview/features.md#operator-maturity-lifecycle) for stage definitions.