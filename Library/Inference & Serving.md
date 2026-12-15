# Inference & Serving

[[Library|← Back to Library index]] · Related: [[GPU, CUDA & Kernels]] · [[Distributed Training]] · [[LLM Architecture & Scaling]]

Inference engines, speculative decoding, KV-cache management, quantization, and production serving. Study the path from model weights to reliable, efficient tokens.

**Suggested reading order:** Inside Nano-vLLM (Part 1) → mini-SGLang → speculative decoding (DFlash + Spec V2) → KV-cache infra problems → Red Hat distributed-inference series.

### Build engines from scratch (vLLM / SGLang)
<!-- resource-id: efficient-inference-serving__understanding-llm-inference-engines-inside-nano-vllm-part-1 -->
- **[Understanding LLM Inference Engines: Inside Nano-vLLM (Part 1)](https://neutree.ai/blog/nano-vllm-part-1)** · `Blog` · Neutree AI · *2026-02-01*
  A walkthrough of Nano-vLLM, a ~1,200-line yet production-grade inference engine, built around a producer-consumer Scheduler that batches sequences through prefill and decode phases.
  *Key concepts:* producer-consumer scheduling, prefill vs. decode, block-based KV memory, tensor parallelism, CUDA graphs

<!-- resource-id: efficient-inference-serving__building-mini-vllm-nano-vllm-blog -->
- **[Building Mini-vLLM (nano-vllm blog)](https://github.com/ovshake/nano-vllm/blob/main/BLOG.md)** · `Repo` · GitHub (ovshake) · *—*
  An educational guide to nano-vllm, a minimalist LLM inference engine demonstrating PagedAttention and continuous batching, with interactive learning modes to reveal how modern engines work internally.
  *Key concepts:* PagedAttention, continuous batching, prefix caching, speculative decoding, chunked prefill, FlashAttention

<!-- resource-id: efficient-inference-serving__mini-sglang-learn-sglang-from-scratch -->
- **[mini-SGLang (learn SGLang from scratch)](https://github.com/sgl-project/mini-sglang)** · `Repo` · GitHub (sgl-project) · *—*
  A compact ~5,000-line Python reimplementation of SGLang meant to demystify modern LLM serving, delivering high-performance serving behind an OpenAI-compatible API.
  *Key concepts:* radix cache, tensor parallelism, chunked prefill, overlap scheduling, FlashInfer integration

<!-- resource-id: efficient-inference-serving__tracing-vllm-sglang-internals-linkedin-post -->
- **[Tracing vLLM & SGLang internals (LinkedIn post)](https://www.linkedin.com/feed/update/urn:li:activity:7413999777731772416/)** · `Blog` · LinkedIn · *—* · ⚠️unverified
  A practitioner post on instrumenting and tracing the request lifecycle inside vLLM and SGLang to understand scheduling, batching, and kernel dispatch behavior in production.
  *Key concepts:* engine tracing, request lifecycle, scheduler internals, batching, profiling

<!-- resource-id: efficient-inference-serving__nano-vllm-a-minimal-inference-engine -->
- **[nano-vllm: A Minimal Inference Engine](https://github.com/GeeeekExplorer/nano-vllm/tree/main)** · `Repo` · GeeeekExplorer / nano-vllm contributors · *—*
  A compact inference-engine implementation for studying the components behind high-throughput language-model serving. Its README describes prefix caching, tensor parallelism, torch.compile, and CUDA graphs; this is the upstream repository, distinct from the existing fork in the Library.
  *Key concepts:* vLLM, Inference serving, Prefix caching, Tensor parallelism, CUDA graphs

<!-- resource-id: efficient-inference-serving__how-to-approach-vllm-minivllm-roadmap -->
- **[How to Approach vLLM: MinivLLM Roadmap](https://github.com/Wenyueh/MinivLLM/blob/main/HowToApproachvLLM.md)** · `Repo` · Wenyueh / MinivLLM · *—*
  A bottom-up study plan for reconstructing inference-engine components, starting with operations such as normalization and progressing toward model execution. The notes include hardware-specific experiments and discuss where compilation overhead changes the payoff of optimization.
  *Key concepts:* Inference serving, vLLM, RMSNorm, torch.compile, Kernel benchmarking

<!-- resource-id: efficient-inference-serving__mini-sglang-part-1-architecture-engine-request-flow -->
- **[Mini SGLang, Part 1: Architecture, Engine & Request Flow](https://blog.dotieuthien.com/posts/mini-sglang-part-1)** · `Blog` · Thien Do · *—*
  Traces a request through the frontend, tokenizer, scheduler, engine, and detokenizer of Mini SGLang. It connects paged KV storage and CUDA-graph execution to request completion and prefix-cache reuse.
  *Key concepts:* SGLang, Request lifecycle, Paged KV cache, CUDA graphs, Prefix caching

<!-- resource-id: efficient-inference-serving__vllm-architecture-overview -->
- **[vLLM Architecture Overview](https://docs.vllm.ai/en/latest/design/arch_overview/)** · `Blog` · vLLM Project · *—*
  Maps vLLM's offline and online entrypoints to its API server, engine core, GPU workers, and optional data-parallel coordinator. The design page relates process counts and responsibilities to deployment parallelism and points to the corresponding source modules.
  *Key concepts:* vLLM, Inference engines, GPU workers, Data parallelism, Process architecture


### Speculative decoding
<!-- resource-id: efficient-inference-serving__jetspecpp-fast-lossless-speculative-decoding -->
- **[JetSpec++: Fast, Lossless Speculative Decoding](https://arxiv.org/abs/2610.19792)** · `Paper` · arXiv / Hao AI Lab · *2026-10-14*
  Combines intra-block self-refinement, inter-block foresight drafting, and pipelined drafting and verification for lossless speculative decoding. The paper reports up to 7.45× speedup over autoregressive decoding and 1.54× over DSpark in its evaluated setups; treat these as workload- and hardware-specific results while using the architecture to study where draft quality and verification overlap interact.
  *Key concepts:* Speculative decoding, Lossless generation, Block drafting, Draft verification, Pipeline overlap, Inference latency

<!-- resource-id: efficient-inference-serving__dspark-confidence-scheduled-speculative-decoding-with-semi-autoregressive-generation -->
- **[DSpark: Confidence-Scheduled Speculative Decoding with Semi-Autoregressive Generation](https://github.com/deepseek-ai/DeepSpec/blob/main/DSpark_paper.pdf)** · `Paper` · DeepSeek (GitHub) · *—* · ⚠️unverified
  DeepSeek's DSpark accelerates decoding by combining confidence-based scheduling of draft acceptance with semi-autoregressive (multi-token block) generation, adaptively deciding how aggressively to draft based on model confidence.
  *Key concepts:* confidence scheduling, semi-autoregressive generation, draft acceptance, lossless acceleration, multi-token blocks

<!-- resource-id: efficient-inference-serving__dspark-explained-video -->
- **[DSpark explained (video)](https://www.youtube.com/watch?v=eFgknPFK-g0)** · `Video` · YouTube · *—* · ⚠️unverified
  A video explainer walking through DSpark's confidence-scheduled speculative decoding and why it speeds up inference at no quality cost.
  *Key concepts:* speculative decoding, DeepSeek DSpark, draft-and-verify, inference speedup

<!-- resource-id: efficient-inference-serving__dflash-block-diffusion-for-flash-speculative-decoding -->
- **[DFlash: Block Diffusion for Flash Speculative Decoding](https://arxiv.org/pdf/2602.06036)** · `Paper` · arXiv · *2026-05-28*
  DFlash uses a lightweight block-diffusion draft model to generate candidate tokens in parallel (rather than sequentially), conditioning on the target model's context features and verifying in parallel to reach over 6x lossless acceleration and up to 2.5x higher speedup than EAGLE-3.
  *Key concepts:* block diffusion drafting, parallel generation, context feature conditioning, acceptance-rate optimization, lossless speculative decoding

<!-- resource-id: efficient-inference-serving__the-next-generation-of-speculative-decoding-dflash-and-spec-v2-lmsys -->
- **[The next generation of speculative decoding: DFlash and Spec V2 (LMSYS)](https://www.lmsys.org/blog/2026-06-15-next-generation-speculative-decoding-dflash-v2/)** · `Blog` · LMSYS · *2026-06-15*
  Z Lab, Modal, and the SGLang team present DFlash — parallel block-diffusion drafting with KV-cache injection — paired with SGLang's Spec V2 engine, reporting higher throughput than both the baseline and native MTP on a Qwen 3.5 397B-A17B draft.
  *Key concepts:* block diffusion, KV-cache injection, Spec V2 overlap scheduler, acceptance length vs. drafting cost, parallel verification

<!-- resource-id: efficient-inference-serving__speculative-decoding-theory-and-implementation-in-vllm -->
- **[Speculative Decoding: Theory and Implementation in vLLM](https://substack.com/@mayankpratapsingh022/p-205325757)** · `Blog` · Mayank Pratap Singh · *2026-07-12*
  Spleculative Decoding with EAGLE3
  *Key concepts:* Spleculative Decoding

<!-- resource-id: efficient-inference-serving__dflash-3x-faster-llm-inference -->
- **[DFlash: 3x faster LLM inference](https://www.baseten.co/blog/dflash-faster-llm-inference/)** · `Blog` · Basen Blog · *2026-07-23*
  Summary DFlash Paper
  *Key concepts:* DFlash

<!-- resource-id: efficient-inference-serving__the-complete-guide-to-llm-quantization-with-vllm-benchmarks-best-practices-jaydev-tonde -->
- **[The Complete Guide to LLM Quantization with vLLM: Benchmarks & Best Practices Jaydev Tonde](https://jarvislabs.ai/blog/vllm-quantization-complete-guide-benchmarks)** · `Blog` · Unknown · *2026-07-29*
  Key survey LLM Quantization with vLLM
  *Key concepts:* —

<!-- resource-id: efficient-inference-serving__tech-why-mla-and-mtp-fight-each-other-attention-through-arithmetic-intensity -->
- **[[Tech] Why MLA and MTP Fight Each Other: Attention Through Arithmetic Intensity](https://changyi.fun/posts/attention-arithmetic-intensity/)** · `Blog` · Changyi Yang · *2026-08-09* · ⭐
  Uses an idealized BF16 attention-core model to compare cache reuse in MHA, GQA, MQA, and MLA, then explains why speculative verification can consume MLA's remaining compute headroom. Distinguishes absorbed decode from expanded prefill and includes a positional-key correction. Arithmetic intensity alone cannot rank algorithms: absolute FLOPs, bytes, kernel realization, and full-model costs still matter.
  *Key concepts:* Arithmetic intensity, Roofline model, Multi-head latent attention, Speculative decoding, KV cache reuse

<!-- resource-id: efficient-inference-serving__speculative-decoding-how-it-evolved-when-it-stays-lossless-and-what-s-next -->
- **[Speculative Decoding: How It Evolved, When It Stays Lossless, and What's Next](https://neurips2026-speculative-decoding.vercel.app/)** · `Blog` · Lily Zhang and Madison Kanna · *—*
  Introduces draft-and-verify decoding and the rejection-sampling argument for preserving a target model's distribution under the stated algorithmic assumptions. The tutorial then motivates parallel drafting and evaluation questions; its page labels the NeurIPS Education Track submission as under review.
  *Key concepts:* Speculative decoding, Rejection sampling, Draft models, Lossless decoding, Inference latency

<!-- resource-id: efficient-inference-serving__exploring-speculative-decoding-in-vllm-on-amd-gpus -->
- **[Exploring Speculative Decoding in vLLM on AMD GPUs](https://vllm.ai/blog/2026-08-23-speculative-decoding-amd-gpus)** · `Blog` · AMD and Embedded LLM / vLLM · *2026-08-23*
  Compares several draft-and-verify approaches in a vLLM serving environment on AMD GPUs. The introduction separates proposal mechanisms and emphasizes that throughput depends on model family, draft checkpoint, proposal length, workload, and acceptance behavior rather than one universally best method.
  *Key concepts:* Speculative decoding, vLLM, ROCm, Draft models, Workload-aware tuning

<!-- resource-id: efficient-inference-serving__hardware-aware-dynamic-speculative-decoding -->
- **[Hardware-aware dynamic speculative decoding](https://cohere.com/blog/hardware-aware-dynamic-speculative-decoding)** · `Blog` · Ekagra Ranjan / Cohere · *2026-07-10*
  Adjusts draft length to the serving workload and hardware regime instead of keeping it fixed. Explains why verification can help bandwidth-bound decoding but hurt compute-bound batches, and why the batch-size relationship differs between dense and MoE models.
  *Key concepts:* Speculative decoding, Dynamic draft length, Roofline model, Batching, MoE inference

<!-- resource-id: efficient-inference-serving__online-dspark-training-example-in-speculators -->
- **[Online DSpark training example in Speculators](https://github.com/vllm-project/speculators/blob/main/examples/train/dspark_qwen3_0_6b_sharegpt_online.sh)** · `Repo` · vLLM Project · *—*
  A concrete script wiring response regeneration, dataset preparation, and online draft-model training against a live vLLM server. Its comments distinguish DSpark's Markov/confidence additions from the underlying DFlash pipeline and label the small example as a pipeline check rather than a strong-performance recipe.
  *Key concepts:* DSpark, Speculative decoding, Online distillation, vLLM, Training pipelines

<!-- resource-id: efficient-inference-serving__vllm-dynamic-speculative-decoding -->
- **[vLLM Dynamic Speculative Decoding](https://docs.vllm.ai/en/latest/features/speculative_decoding/dynamic_speculative_decoding)** · `Blog` · vLLM documentation contributors · *—*
  Adjusts the number of draft tokens according to scheduled concurrency so verification cost does not overwhelm the benefit of speculation. The documentation illustrates workload-specific batch-size ranges, including long-tail RL rollouts, and records important method, model-runner, CUDA-graph, and data-parallel limitations. These are settings to validate for a deployment, not a guarantee that speculative decoding always improves latency.
  *Key concepts:* Speculative decoding, Dynamic draft length, Verification cost, CUDA graphs, Rollout tails

<!-- resource-id: efficient-inference-serving__deepspec-training-and-evaluating-speculative-draft-models -->
- **[DeepSpec: Training and Evaluating Speculative Draft Models](https://github.com/deepseek-ai/DeepSpec/tree/main)** · `Repo` · DeepSeek / DeepSpec contributors · *—*
  Provides a pipeline for preparing target-model caches, training draft models, and evaluating speculative acceptance across tasks. Its README covers DSpark, DFlash, and Eagle3, and warns that cached-target storage can be large. Released comparisons use specific non-thinking target-generation settings; domain or thinking-mode use may require retraining rather than reusing headline results.
  *Key concepts:* Speculative decoding, Draft-model training, Target caching, Acceptance evaluation, Benchmark alignment


### KV cache, MoE & kernels for inference
<!-- resource-id: efficient-inference-serving__sglang-hicache-hierarchical-cache -->
- **[HiCache in SGLang: Hierarchical KV Caching](https://www.sglang.io/blog/hicache)** · `Blog` · SGLang / Yichi Zhang et al. · *—*
  Explains GPU L1, CPU L2, and external-storage L3 cache tiers for preserving reusable prefixes, including hybrid-model state and overlapping transfers. Its 15.5× effective input-throughput and near-98% hit-rate figures concern one reported DeepSeek-V4-Flash multi-turn benchmark, not a general serving speedup.
  *Key concepts:* hierarchical KV cache, prefix reuse, CPU offload, external storage, hybrid-model state

<!-- resource-id: efficient-inference-serving__kv-cache-compression-and-its-infra-problems-nvidia -->
- **[KV-cache compression and its infra problems (NVIDIA)](https://research.nvidia.com/labs/eai/blogs/kv-cache-compression-and-its-infra-problems/)** · `Blog` · NVIDIA Research · *2026-06-12*
  Examines why KV-cache compression fails in production: FlashAttention never materializes the attention scores that eviction methods depend on, and paged allocators can't reclaim fragmented blocks. TriAttention sidesteps both, reaching 2.5x faster decode and 10.7x KV reduction.
  *Key concepts:* KV-cache eviction, attention-score dependency, paged-attention fragmentation, pre-RoPE geometry, forward-packing compaction

<!-- resource-id: efficient-inference-serving__the-vllm-moe-playbook-tp-dp-pp-and-expert-parallelism-amd-rocm -->
- **[The vLLM MoE Playbook: TP, DP, PP and Expert Parallelism (AMD ROCm)](https://rocm.blogs.amd.com/software-tools-optimization/vllm-moe-guide/README.html)** · `Blog` · AMD ROCm · *2025-11-24*
  A parallelism decision guide for serving MoE models on vLLM/MI300X, benchmarking DeepSeek-R1, Qwen3, and Llama-4; shows TP+EP wins low-concurrency latency while DP+EP scales throughput.
  *Key concepts:* tensor/data/pipeline/expert parallelism, DP attention, expert activation density, MLA/MQA KV duplication, AllToAll vs. AllReduce

<!-- resource-id: efficient-inference-serving__moe-as-dense-gemm-optimizing-low-latency-moe-inference-on-nvidia-blackwell -->
- **[MoE as Dense GEMM: Optimizing Low-Latency MoE Inference on NVIDIA Blackwell](https://github.com/NVIDIA/TensorRT-LLM/blob/main/docs/source/blogs/tech_blog/blog24_MoE_as_Dense_GEMM.md)** · `Blog` · NVIDIA (TensorRT-LLM) · *—*
  Introduces DENSEGEMM, reformulating routed-expert compute as a single large dense GEMM with per-token alpha masks; in the memory-bound low-latency regime the extra arithmetic is nearly free, yielding up to 1.12x speedup on DeepSeek-V3-style models.
  *Key concepts:* dense GEMM reformulation, memory-bound regime, NVFP4 quantization, CuTe DSL kernels, alpha masking, Blackwell tcgen05 MMA

<!-- resource-id: efficient-inference-serving__dissecting-flashinfer-a-systems-perspective-on-high-performance-llm-inference -->
- **[Dissecting FlashInfer — A Systems Perspective on High-Performance LLM Inference](https://ydnyshhh.github.io/posts/flash_infer/)** · `Blog` · ydnyshhh.github.io · *2025-10-09*
  A systems deep dive into FlashInfer as a unified attention-kernel interface, covering its block-sparse KV-cache format, JIT-compiled attention variants, and a cost-model scheduler that load-balances variable-length requests.
  *Key concepts:* unified kernel interface, block-sparse-row KV cache, paged-KV abstraction, JIT user-defined functors, cost-model scheduler, MLA matrix absorption

<!-- resource-id: efficient-inference-serving__your-vllm-replicas-are-isolated-cache-islands-and-mooncake-fixes-that -->
- **[Your vLLM replicas are isolated cache islands and Mooncake fixes that](https://x.com/RedHat_AI/status/2086832585972359606)** · `Blog` · Unknown · *2026-08-23*
  Your vLLM replicas are isolated cache islands and Mooncake fixes that
  *Key concepts:* —

<!-- resource-id: efficient-inference-serving__lmcache-kv-cache-offloading-and-reuse -->
- **[LMCache: KV Cache Offloading and Reuse](https://github.com/LMCache/LMCache/tree/dev)** · `Repo` · LMCache contributors · *—*
  An engine-independent layer for storing and sharing KV caches across GPU, CPU, local, and remote storage. Its README describes persistent cache reuse, prefill/decode transfer, observability, and selective recomputation for non-prefix reuse.
  *Key concepts:* KV cache, Cache offloading, Prefix caching, Prefill-decode disaggregation, Inference serving

<!-- resource-id: efficient-inference-serving__how-prompt-caching-works -->
- **[How prompt caching works - Paged Attention and Automatic Prefix Caching plus practical tips](https://sankalp.bearblog.dev/how-prompt-caching-works)** · `Blog` · Sankalp · *2025-11-30*
  Connects practical prompt layout to vLLM's paged attention and automatic prefix caching. It distinguishes keeping a conversation prefix stable from reusing a shared prefix across requests, while explaining prefill/decode and memory-allocation mechanics.
  *Key concepts:* Prompt caching, PagedAttention, KV cache, Prefill-decode, vLLM

<!-- resource-id: efficient-inference-serving__prompt-caching-how-it-works-and-why-it-matters -->
- **[Prompt caching: 10x cheaper LLM tokens, but how?](https://ngrok.com/blog/prompt-caching)** · `Blog` · Sam Rose / ngrok · *2025-12-16*
  Uses an author's experiments to explain how shared prompt prefixes and KV-cache reuse affect inference cost and latency. Pricing examples and measured cache behavior are time- and provider-specific, so the enduring value is the cache mechanism and experiment design.
  *Key concepts:* Prompt caching, KV cache, Prefill-decode, Latency, Inference benchmarking

<!-- resource-id: efficient-inference-serving__moe-inference-engineering-clearly-explained -->
- **[MoE inference engineering, clearly explained](https://x.com/_avichawla/status/2100876555409039605)** · `Blog` · Avi Chawla / X article · *2026-09-18*
  Separates per-token activated parameters from the full weights a serving system must keep available. Traces expert routing toward grouped computation and cross-device communication, explaining why fewer executed FLOPs do not automatically imply lower end-to-end latency.
  *Key concepts:* MoE inference, Expert routing, Grouped GEMM, Expert parallelism, Memory footprint

<!-- resource-id: efficient-inference-serving__lmcache-quickstart-vllm-integration -->
- **[LMCache Quickstart: vLLM integration](https://docs.lmcache.ai/getting_started/quickstart.html)** · `Blog` · LMCache Project · *—*
  Explains vLLM integration with LMCache through a standalone multiprocess service or an in-process connector. A paired-request example shows shared prompt prefixes being stored and retrieved from the external cache, with distinct connector and version requirements.
  *Key concepts:* LMCache, vLLM, Prefix caching, KV cache reuse, Cache connectors

<!-- resource-id: efficient-inference-serving__kimi-k3-is-here-efficient-day-0-support-on-vllm -->
- **[Kimi K3 Is Here: Efficient Day-0 Support on vLLM](https://vllm.ai/blog/2026-07-27-k3)** · `Blog` · vLLM Team and Inferact · *2026-07-27*
  Explains serving a hybrid recurrent-attention MoE through coordinated KDA-state and paged-KV caches, fine-grained prefix reuse, fused residual/attention kernels, and prefill/decode disaggregation. Adds DSpark speculative decoding and selective cache retention. Its reported 3.14× single-user speedup is tied to SPEED Bench on 16 GB300 GPUs, not a general throughput guarantee or a hardware-independent deployment result.
  *Key concepts:* Kimi Delta Attention, Hybrid prefix caching, DSpark, Prefill/decode disaggregation, Cache retention


### Scaling, streaming & disaggregation
<!-- resource-id: efficient-inference-serving__deepinfer-deepseek-inference-framework -->
- **[DeepInfer: DeepSeek's Large-Scale Inference Framework](https://github.com/deepseek-ai/DeepInfer)** · `Repo` · DeepSeek · *—* · ⭐
  Official open-source DeepSeek inference engine. This release supports offline inference for DeepSeek-V4.1-Flash and documents kernels, MoE/attention parallelism, speculative decoding, asynchronous scheduling, and deterministic sampling. A complete serving service still needs KV-cache, prefill/decode disaggregation, and replica load balancing outside this release; performance has not been reproduced here.
  *Key concepts:* inference engine, DeepSeek serving, expert parallelism, kernels, deployment

<!-- resource-id: efficient-inference-serving__go-big-or-go-oom-the-art-of-scaling-vllm -->
- **[Go big or go OOM: the art of scaling vLLM](https://www.ai21.com/blog/scaling-vllm-without-oom/)** · `Blog` · AI21 Labs · *2026-02-05*
  Tackles GPU underutilization in LLM-as-a-Judge deployments with single-node tuning plus multi-node autoscaling, hitting ~2x throughput; notably found 4-GPU TP beat both 1- and 8-GPU setups for their workload.
  *Key concepts:* continuous batching, max-num-seqs/max-num-batched-tokens tuning, tensor parallelism, NSGA-II auto-tuning, queue-based HPA

<!-- resource-id: efficient-inference-serving__streaming-requests-realtime-api-in-vllm -->
- **[Streaming Requests & Realtime API in vLLM](https://vllm.ai/blog/2026-01-31-streaming-realtime)** · `Blog` · vLLM · *2026-01-31*
  vLLM adds incremental streaming input and a WebSocket Realtime API for voice/transcription, using an "anchor request" pattern to preserve KV state across streamed chunks.
  *Key concepts:* StreamingInput interface, anchor request pattern, causal vs. bidirectional attention, sliding-window attention, WebSocket Realtime API

<!-- resource-id: efficient-inference-serving__lecture-58-disaggregated-llm-inference-video -->
- **[Lecture 58: Disaggregated LLM Inference (video)](https://www.youtube.com/watch?v=tIPDwUepXcA)** · `Video` · YouTube · *—* · ⚠️unverified
  A lecture on disaggregated inference — running prefill and decode on separate GPU pools — covering the motivation, KV-cache transfer between stages, and scheduling trade-offs.
  *Key concepts:* prefill/decode disaggregation, KV-cache transfer, resource pooling, TTFT vs. TPOT, interconnect bandwidth

<!-- resource-id: efficient-inference-serving__the-shift-to-distributed-llm-inference -->
- **[The Shift to Distributed LLM Inference: 3 Key Technologies Breaking Single-Node Bottlenecks](https://bentoml.com/blog/the-shift-to-distributed-llm-inference)** · `Blog` · Bo Jiang & Sherlock Xu / BentoML · *—*
  Explains three distributed-serving patterns: separating prefill from decode, routing according to cache utilization, and routing to workers with reusable prefixes. It frames these patterns around workload and memory tradeoffs rather than treating distribution as an automatic speedup.
  *Key concepts:* Distributed inference, Prefill-decode disaggregation, KV cache, Load balancing, Prefix routing

<!-- resource-id: efficient-inference-serving__data-parallel-vision-encoding-in-vllm -->
- **[Accelerating Multimodal Inference in vLLM: The One-Line Optimization for Large Multimodal Models](https://rocm.blogs.amd.com/software-tools-optimization/vllm-dp-vision/README.html)** · `Blog` · AMD ROCm engineering · *2026-01-02*
  Explores running vision encoders with data parallelism while the language decoder uses tensor parallelism. The design aims to avoid unnecessary communication in multimodal inference; reported gains are tied to the article's models and AMD hardware.
  *Key concepts:* Multimodal inference, Data parallelism, Tensor parallelism, Vision encoders, vLLM

<!-- resource-id: efficient-inference-serving__parallelism-strategies-for-llm-inference-clearly-explained -->
- **[Parallelism strategies for LLM inference, clearly explained](https://x.com/_avichawla/status/2107427400779026843)** · `Blog` · Avi Chawla / X article · *2026-10-06*
  Explains distributed inference as a data-placement problem across separate GPU memories. Compares partitioned state, replicated state, communication frequency, and service-level metrics so additional devices are evaluated against both capacity and latency constraints.
  *Key concepts:* Inference parallelism, Tensor parallelism, Pipeline parallelism, Collective communication, Service-level objectives


### Distributed AI inference series (Red Hat)
<!-- resource-id: efficient-inference-serving__designing-distributed-ai-inference-core-concepts-and-scaling-dimensions -->
- **[Designing distributed AI inference: Core concepts and scaling dimensions](https://developers.redhat.com/articles/2026/06/22/designing-distributed-ai-inference-core-concepts-and-scaling-dimensions)** · `Blog` · Red Hat Developers · *2026-06-22*
  Establishes mental models for distributed inference, centering the structural tension between compute-bound prefill and bandwidth-bound decode, and maps business KPIs to a five-dimensional parallelism framework.
  *Key concepts:* prefill vs. decode, 5D parallelism, decode context parallel (DCP), expert-parallel load balancing, KV-cache management, TTFT/TPOT/hit-rate KPIs

<!-- resource-id: efficient-inference-serving__optimizing-distributed-ai-inference-advanced-deployment-patterns -->
- **[Optimizing distributed AI inference: Advanced deployment patterns](https://developers.redhat.com/articles/2026/06/24/optimizing-distributed-ai-inference-advanced-deployment-patterns)** · `Blog` · Red Hat Developers · *2026-06-24*
  Examines three optimizations — prefill/decode disaggregation, KV-cache tiering/sharing, and speculative decoding — arguing they should be applied to measured traffic patterns rather than as universal defaults.
  *Key concepts:* P/D disaggregation, KV tiering (HBM/DRAM/NVMe), LMCache prefix sharing, cache-aware routing (llm-d), constrained-decoding acceptance collapse

<!-- resource-id: efficient-inference-serving__deploying-distributed-ai-inference-blueprints-troubleshooting -->
- **[Deploying distributed AI inference: Blueprints & troubleshooting](https://developers.redhat.com/articles/2026/06/26/deploying-distributed-ai-inference-blueprints-troubleshooting)** · `Blog` · Red Hat Developers · *2026-06-26*
  Presents six deployment blueprints matched to traffic patterns (from high-concurrency chat to single-GPU edge) plus troubleshooting recipes and a roadmap from single-node vLLM to multi-tenant AI grids.
  *Key concepts:* deployment blueprints, KV-cache tiering, speculative decoding, model cascading, SLO-aware admission control, llm-d scheduling

### Courses & quantization
<!-- resource-id: efficient-inference-serving__mit-6-5940-fall-2026-tinyml-efficient-ai-computing -->
- **[MIT 6.5940 Fall 2026 — TinyML and Efficient AI Computing](https://hanlab.mit.edu/courses/2026-fall-65940)** · `Course` · MIT HAN Lab · *2026*
  The official Fall 2026 course hub links the syllabus, lecture slides and videos, and labs on GPU basics, pruning, architecture search, quantization, and deploying an LLM on a laptop. It is the current offering, distinct from the Fall 2024 course already in the Library.
  *Key concepts:* efficient inference, pruning and sparsity, quantization, neural architecture search, GPU basics, on-device LLM deployment

<!-- resource-id: efficient-inference-serving__fast-efficient-llm-inference-with-vllm-deeplearning-ai -->
- **[Fast & Efficient LLM Inference with vLLM (DeepLearning.AI)](https://learn.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm/lesson/rm60gb/introduction)** · `Course` · DeepLearning.AI × Red Hat · *—*
  A hands-on course on deploying open-source LLMs efficiently with vLLM, teaching quantization, PagedAttention, and serving strategies with benchmarking to balance latency, throughput, and quality.
  *Key concepts:* PagedAttention, quantization, KV-cache management, continuous batching, prefix caching, GuideLLM/LM-Eval benchmarking

<!-- resource-id: efficient-inference-serving__efficient-model-serving-mlss-alex-smola-video -->
- **[Efficient Model Serving (MLSS, Alex Smola) — video](https://www.youtube.com/watch?v=XIY2lAsZLt8)** · `Video` · YouTube (MLSS) · *—* · ⚠️unverified
  An MLSS lecture by Alex Smola on efficient model serving, covering the systems and hardware considerations behind serving models at scale. [Slides](https://alex.smola.org/posts/45-mlss-efficiency/main.pdf).
  *Key concepts:* model serving systems, hardware accelerators, batching, latency vs. throughput, memory hierarchy

<!-- resource-id: efficient-inference-serving__reverse-engineering-gguf-post-training-quantization-video -->
- **[Reverse-engineering GGUF | Post-Training Quantization (video)](https://www.youtube.com/watch?v=vW30o4U9BFE)** · `Video` · YouTube · *—* · ⚠️unverified
  A hands-on video dissecting the GGUF file format and how post-training quantization schemes (llama.cpp k-quants) pack weights, block scales, and metadata for efficient inference.
  *Key concepts:* GGUF format, post-training quantization, block-wise k-quants, weight/scale packing, llama.cpp

<!-- resource-id: efficient-inference-serving__interview-llm-inference-pdf -->
- **[Interview: LLM Inference (PDF)](https://drive.google.com/file/d/1mfTzOnwn8yx4eKObjPvpd-B_toGkQ_tu/view)** · `Paper` · Google Drive · *—* · ⚠️unverified
  An interview-prep document on LLM inference fundamentals, covering the metrics, memory, and optimization concepts commonly asked about in ML-systems/inference interviews.
  *Key concepts:* prefill/decode, KV cache, batching, quantization, TTFT/TPOT, tensor parallelism

<!-- resource-id: efficient-inference-serving__inference-engineer-book -->
- **[Inference Engineer Book](https://www.baseten.co/inference-engineering/)** · `Book` · Unknown · *2026-08-23*
  Inference Engineer Book 1
  *Key concepts:* —

### More engine internals & tutorials
<!-- resource-id: efficient-inference-serving__understanding-high-throughput-llm-inference-systems-vllm-architecture-deep-dive -->
- **[Understanding High Throughput LLM Inference Systems (vLLM architecture deep dive)](https://aerlabs.tech/blogs/vllm-architecture-deep-dive)** · `Blog` · AER Labs · *2025-01-09*
  A systems-engineering deep dive into how vLLM reclaims the GPU VRAM wasted by naive serving, arguing its throughput comes from four combined innovations rather than a single breakthrough.
  *Key concepts:* PagedAttention, preemptive scheduling, prefill/decode specialization, guided decoding, KV cache block pooling

<!-- resource-id: efficient-inference-serving__ml-systems-infrastructure-tutorial-mlsys-for-dummies -->
- **[ML Systems Infrastructure Tutorial (mlsys for dummies)](https://abhishekmaiti.com/mlsys-for-dummies)** · `Course` · Abhishek Maiti · *—*
  A hands-on 14-chapter tutorial taking readers from distributed primitives to production RLHF, aimed at those fluent in PyTorch but new to distributed systems.
  *Key concepts:* NCCL communication primitives, training parallelism (DDP/FSDP/tensor/pipeline), KV cache management, prefill/decode inference lifecycle, RLHF multi-model orchestration

<!-- resource-id: efficient-inference-serving__vllm-from-scratch-with-flexattention -->
- **[vLLM from scratch with FlexAttention](https://jonathanc.net/blog/vllm-flex-attention-from-scratch)** · `Blog` · Jonathan C. · *2025-08-07*
  Documents the flex-nano-vllm project: building a minimal vLLM-style inference engine on PyTorch FlexAttention in ~1000 lines that reaches roughly 90% of production vLLM performance.
  *Key concepts:* FlexAttention BlockMask, paged attention, dynamic KV cache updates, CUDA graph capture, request preemption

<!-- resource-id: efficient-inference-serving__sglang-cookbook -->
- **[SGLang Cookbook](https://cookbook.sglang.io/)** · `Repo` · SGLang · *—*
  A community-maintained collection of practical deployment guides and benchmarks answering how to run SGLang and related models on specific hardware for specific tasks.
  *Key concepts:* autoregressive model serving, diffusion model serving, hardware-specific deployment, benchmarking, production configuration

<!-- resource-id: efficient-inference-serving__ray-data-llm-enables-2x-throughput-over-vllm -->
- **[Ray Data LLM enables 2x throughput over vLLM](https://www.anyscale.com/blog/ray-data-llm-2x-throughput-vs-vllm)** · `Blog` · Anyscale · *—*
  Explains how Ray Data LLM doubles offline batch-inference throughput versus vLLM's synchronous engine by combining asynchronous execution at both batch and token levels with streaming datasets.
  *Key concepts:* asynchronous batch execution, token-level continuous batching, streaming data processing, pipeline disaggregation, fault tolerance

<!-- resource-id: efficient-inference-serving__inside-sglang-architecture-deep-dive -->
- **[SGLang Deep Dive: Inside SGLang](https://blog.sugiv.fyi/sglang-deep-dive-inside-sglang)** · `Blog` · SugiV · *2025-09-27*
  A code-oriented walkthrough of SGLang's serving architecture, including scheduling, prefix reuse, and structured generation. It targets the author's examined v0.5.2 implementation, so current internals may differ.
  *Key concepts:* SGLang, RadixAttention, Scheduling, Prefix caching, Structured generation

<!-- resource-id: efficient-inference-serving__sglang-efficient-execution-of-structured-language-model-programs -->
- **[Fast and Expressive LLM Inference with RadixAttention and SGLang](https://lmsys.org/blog/2024-01-17-sglang)** · `Blog` · LMSYS / SGLang authors · *2024-01-17*
  Introduces SGLang's co-designed programming interface and execution runtime. RadixAttention reuses KV caches across shared prefixes in structured language-model programs; the original performance comparisons are tied to the tested models and hardware.
  *Key concepts:* SGLang, RadixAttention, KV cache, Structured generation, Inference serving

<!-- resource-id: efficient-inference-serving__inside-vllm-anatomy-of-a-high-throughput-llm-inference-system -->
- **[Inside vLLM: Anatomy of a High-Throughput LLM Inference System](https://aleksagordic.com/blog/vllm)** · `Blog` · Aleksa Gordić · *—*
  Builds a mental model of vLLM from engine construction and scheduling through caching, advanced decoding, and distributed serving. The analysis is pinned to commit 42172ad from August 9, 2025 and focuses on the V1 engine.
  *Key concepts:* vLLM, Scheduling, PagedAttention, Continuous batching, Distributed inference

<!-- resource-id: efficient-inference-serving__vllm-openai-compatible-server-code-walkthrough-part-1 -->
- **[vLLM OpenAI-Compatible Server: Code Walkthrough, Part 1](https://zerohertz.github.io/vllm-openai-1)** · `Blog` · Zerohertz · *2025-06-12*
  A code walkthrough following server startup from command-line arguments into vLLM's engine, executor, and worker components. It maps the API-serving path to execution layers and is best read alongside the version of source code examined.
  *Key concepts:* vLLM, Inference serving, Request lifecycle, Engine architecture, Code walkthrough

<!-- resource-id: efficient-inference-serving__continuous-batching-from-first-principles -->
- **[Continuous Batching from First Principles](https://huggingface.co/blog/continuous_batching)** · `Blog` · Rémi Ouazan Reboul, Arthur Zucker & Luc Georges / Hugging Face · *2025-11-25*
  Derives continuous batching from autoregressive generation, attention, and KV-cache reuse. It explains why replacing finished requests with new work can improve serving throughput and connects that mechanism to prefill and decode behavior.
  *Key concepts:* Continuous batching, KV cache, Autoregressive decoding, Throughput, Inference serving

<!-- resource-id: efficient-inference-serving__demystify-vllm-v1-kvconnector-sharedstorageconnector -->
- **[Demystify vLLM V1 KVconnector SharedStorageConnector](https://blog.diabloneo.com/demystify-vllm-v1-kvconnector-sharedstorageconnector-05a487627036)** · `Blog` · Coffee, Coke and Code · *2025-05-09*
  Walks through the vLLM V1 KV-connector interface using SharedStorageConnector as an example/debug implementation. Connects scheduler metadata, prefix-cache matching, and per-layer load/save calls to host-directory safetensors storage; the explanation describes the 2025 implementation rather than guaranteeing current API behavior.
  *Key concepts:* vLLM, KV cache, KV connectors, Prefix caching, Safetensors

<!-- resource-id: efficient-inference-serving__mastering-llm-techniques-inference-optimization -->
- **[Mastering LLM Techniques: Inference Optimization](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization)** · `Blog` · Shashank Verma and Neal Vaidya / NVIDIA · *2023-11-17*
  Organizes LLM inference around prompt processing, autoregressive decoding, memory capacity, and cache reuse. Surveys model parallelism, MQA/GQA, FlashAttention, paged KV management, quantization, and request scheduling. A useful map of distinct optimization layers: changing the model, changing a kernel, and changing the serving schedule have different compatibility and quality implications.
  *Key concepts:* Prefill and decode, KV caching, Model parallelism, PagedAttention, Inference scheduling


### Quantization, low-latency & KV compression
<!-- resource-id: efficient-inference-serving__cache-aware-prefill-decode-disaggregation-cpd-for-faster-long-context-serving -->
- **[Cache-aware prefill–decode disaggregation (CPD) for faster long-context serving](https://www.together.ai/blog/cache-aware-disaggregated-inference)** · `Blog` · Together AI · *2026-03-04*
  Presents CPD, a serving architecture that separates cold (new context) from warm (cached) workloads and routes them across a distributed KV-cache hierarchy, yielding up to 40% higher throughput and lower TTFT on long-context workloads.
  *Key concepts:* cache-aware routing, three-level KV-cache hierarchy (GPU/DRAM/RDMA), prefill-decode disaggregation, workload isolation, reusability-based scheduling

<!-- resource-id: efficient-inference-serving__turboquant-the-math-behind-it -->
- **[TurboQuant: the math behind it](https://www.baseten.co/blog/i-spent-31-hours-on-the-math-behind-turboquant-so-you-dont-have-to/)** · `Blog` · Baseten · *2026-03-27*
  Walks through PolarQuant, the math underpinning TurboQuant, which achieves over 4.2x KV-cache compression via random preconditioning and recursive polar transforms with analytically precomputed codebooks that need no calibration data.
  *Key concepts:* KV cache compression, random preconditioning, recursive polar transformation, angle-distribution clustering, analytical codebooks, multi-level quantization

<!-- resource-id: efficient-inference-serving__a-guide-to-quantization -->
- **[A guide to quantization](https://ngrok.com/blog/quantization)** · `Blog` · ngrok · *2026-03-25*
  A ground-up guide to LLM quantization showing how it cuts model size ~4x and roughly doubles speed with only 5-10% accuracy loss, validated across perplexity, KL divergence, and benchmarks.
  *Key concepts:* floating-point formats (fp32/fp16/bf16/fp8/fp4), symmetric vs asymmetric quantization, block-based outlier handling, quality measurement (perplexity/KL divergence)

<!-- resource-id: efficient-inference-serving__low-latency-inference-with-speculative-decoding-corsair -->
- **[Low latency inference with speculative decoding (Corsair)](https://gimletlabs.ai/blog/low-latency-spec-decode-corsair)** · `Blog` · Gimlet Labs · *2026-03-11*
  Shows that offloading speculative decoding from GPU to d-Matrix's SRAM-centric Corsair accelerator (2GB on-chip, 150 TB/s bandwidth) delivers 2-10x request-latency improvements when serving gpt-oss-120b.
  *Key concepts:* speculative decoding, SRAM-centric accelerators, heterogeneous inference, draft-length vs acceptance-rate tradeoff, prefill-decode disaggregation

<!-- resource-id: efficient-inference-serving__how-to-serve-big-llm-over-decentralized-gpus-parallax-dynamic-programming -->
- **[How to Serve Big LLM over Decentralized GPUs (Parallax + Dynamic Programming)](https://www.youtube.com/watch?v=xFADPHDHLhI)** · `Video` · YouTube · *—* · ⚠️unverified
  A talk on serving large language models across decentralized, heterogeneous GPU pools using the Parallax framework, applying dynamic programming to partition and schedule model layers across distributed nodes.
  *Key concepts:* decentralized GPU serving, Parallax framework, dynamic-programming layer partitioning, heterogeneous hardware scheduling, distributed inference

<!-- resource-id: efficient-inference-serving__i-quants-vector-quantization-in-gguf -->
- **[I-Quants: Vector Quantization in GGUF](https://github.com/iuliaturc/gguf-docs/blob/main/i-quants.md)** · `Repo` · Iulia Turc / gguf-docs · *—*
  Explains how importance-aware vector quantization differs from earlier scalar GGUF quantizers, including codebooks, scaling, and sign encoding. This is an author's conceptual guide linked to a particular llama.cpp revision, not an official specification for every quantization subtype.
  *Key concepts:* Quantization, GGUF, Vector quantization, Codebooks, llama.cpp

<!-- resource-id: efficient-inference-serving__disaggregated-quantization-specializing-llm-prefill-and-decode -->
- **[Disaggregated Quantization: Specializing LLM Prefill and Decode](https://arxiv.org/abs/2609.26333)** · `Paper` · Andrei Panferov, Maximilian Kleinegger et al. / arXiv · *2026-09-22*
  Specializes quantization formats, weights, and storage placement separately for prompt processing and token generation. The abstract connects compute-oriented prefill quantization with bandwidth-oriented decode compression and explores offloading the additional prefill checkpoint; benefits depend on workload and sequence length.
  *Key concepts:* Quantization, Prefill-decode separation, Weight offloading, NVFP4, Inference efficiency

<!-- resource-id: efficient-inference-serving__mixed-precision-quantization-for-language-models-techniques-and-prospects -->
- **[Mixed-Precision Quantization for Language Models: Techniques and Prospects](https://arxiv.org/abs/2510.16805)** · `Paper` · Mariam Rakka, Marios Fournarakis et al. / arXiv · *2025-10-19*
  Surveys mixed-precision quantization by how precision is allocated across layers and within weights, activations, and KV caches. The abstract emphasizes accuracy–efficiency trade-offs, quantization granularity, and hardware-aware deployment challenges rather than recommending one universally best bit allocation.
  *Key concepts:* Mixed-precision quantization, Bit allocation, Activation quantization, KV cache quantization, Hardware-aware compression


### Serving workloads & load balancing
<!-- resource-id: llm-architecture-scaling-laws__a-year-in-llm-serving-workload-evolution-caching-and-load-balancing -->
- **[A Year in LLM Serving: Workload Evolution, Caching and Load-Balancing](https://arxiv.org/abs/2608.13573)** · `Paper` · Paper · *2026-08-23*
  A Year in LLM Serving: Workload Evolution, Caching and Load-Balancing
  *Key concepts:* —

<!-- resource-id: efficient-inference-serving__mooncake-store-for-agentic-kv-cache-reuse-in-vllm -->
- **[Serving Agentic Workloads at Scale with vLLM x Mooncake](https://vllm.ai/blog/2026-05-06-mooncake-store)** · `Blog` · Yifan Qiao, Trong Dao Le, Ao Shen, Zhewen Li & Bowen Wang / vLLM · *2026-05-06*
  Describes a distributed KV-cache store integrated with vLLM to preserve reusable prefixes across agent turns. Trace-based experiments study latency and cache behavior; the reported speedups depend on the workload, storage, and baseline configuration.
  *Key concepts:* vLLM, Mooncake, KV cache, Prefix caching, Agentic workloads

<!-- resource-id: efficient-inference-serving__investigating-vllm-request-latency -->
- **[vLLM - Why Requests Take Hours Under Load](https://blog.dotieuthien.com/posts/vllm)** · `Blog` · Thien Do · *2025-01-14*
  A firsthand investigation of extreme request latency in vLLM, connecting queue behavior to KV-cache pressure and preemption. It provides a concrete debugging case for understanding scheduling and memory constraints rather than a universal description of every vLLM release.
  *Key concepts:* vLLM, Scheduling, KV cache, Preemption, Latency debugging

<!-- resource-id: efficient-inference-serving__benchmarking-llm-inference-at-scale-with-aiperf -->
- **[Benchmarking LLM Inference at Scale with AIPerf](https://developer.nvidia.com/blog/benchmarking-llm-inference-at-scale-with-aiperf)** · `Blog` · Francesco Di Natale et al. / NVIDIA · *2026-09-18*
  Explains AIPerf's multiprocess load-generation design and why a benchmark client must avoid becoming the bottleneck. Walks through workload shaping and streaming measurements, distinguishing first-token and inter-token latency from whole-request throughput.
  *Key concepts:* Inference benchmarking, Load generation, TTFT, Inter-token latency, Workload replay


### Determinism & reproducibility
<!-- resource-id: thinking-machines-lab__defeating-nondeterminism-in-llm-inference -->
- **[Defeating Nondeterminism in LLM Inference](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)** · `Blog` · Thinking Machines · *2025-09-10*
  Argues that LLM inference nondeterminism comes mainly from batch-size-dependent kernels rather than floating-point concurrency, and shows how batch-invariant kernels for RMSNorm, matmul, and attention yield fully reproducible outputs and enable true on-policy RL.
  *Key concepts:* floating-point non-associativity, batch invariance, data-parallel reduction, split-KV attention, run-to-run determinism

### LinkedIn saves · Aug–Nov 2026
<!-- resource-id: linkedin-saved-7521597328823193601 -->
- **[Topology as an End-to-End Contract: P/D Disaggregated Inference in llm-d on GKE | llm-d](https://llm-d.ai/blog/topology-as-an-end-to-end-contract)** · `Blog` · Sean Horgan / LinkedIn · *2026-10-29* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Sean Horgan. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7518177146364850176 -->
- **[𝗠𝗶𝘅𝘁𝘂𝗿𝗲-𝗼𝗳-𝗘𝘅𝗽𝗲𝗿𝘁𝘀 (𝗠𝗼𝗘) models activate only a fraction of their parameters per token, but all experts still need to reside in GPU](https://www.linkedin.com/feed/update/urn:li:activity:7518177146364850176/)** · `Blog` · Jaydev Tonde / LinkedIn · *2026-10-20* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Jaydev Tonde. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7519850938455584768 -->
- **[More Than DeepInfer: What SGLang Delivers](https://www.lmsys.org/blog/2026-10-24-dsv41-deepinfer)** · `Blog` · SGLang / LinkedIn · *2026-10-24* · ⚠️unverified
  Saved by the owner from a LinkedIn post by SGLang. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7519441616659443712 -->
- **[I experimented with 𝗗𝗮𝘁𝗮 𝗣𝗮𝗿𝗮𝗹𝗹𝗲𝗹𝗶𝘀𝗺 (𝗗𝗣) in 𝘃𝗟𝗟𝗠 to see how much it improves LLM inference throughput under high concurrency.](https://www.linkedin.com/feed/update/urn:li:activity:7519441616659443712/)** · `Blog` · Jaydev Tonde / LinkedIn · *2026-10-23* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Jaydev Tonde. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7518088576807407616 -->
- **[Ex-NVIDIA Engineer: Why AI Is About to Get 1000x Cheaper](https://www.youtube.com/watch?is=ukFs0nPN8QkSRJp5&v=uyzqxIoiobU&feature=youtu.be)** · `Video` · Richard Joy / LinkedIn · *2026-10-19* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Richard Joy. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7517902132398673920 -->
- **[People keep asking me: “abi, where do I actually start with inference systems?” And I will say it one final time: 𝐒𝐭𝐨𝐩 𝐜𝐨𝐥𝐥𝐞𝐜𝐭𝐢𝐧𝐠 𝐜𝐨𝐮](https://maven.com/goabiaryan/inferencing)** · `Blog` · Abi Aryan / LinkedIn · *2026-10-19* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Abi Aryan. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7516801064579383296 -->
- **[When the KV Cache Is Slower Than the GPU: Scaling Remote KV Tiers for Context-Parallel Prefill](https://arxiv.org/abs/2610.21500)** · `Paper` · Muhammad Ibrahim / LinkedIn · *2026-10-16* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Muhammad Ibrahim. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7516118681974738944 -->
- **[TensorRT-LLM/docs/source/blogs/tech_blog/blog30_KV_Cache_Compression_in_TensorRT-LLM.md at main · NVIDIA/TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM/blob/main/docs/source/blogs/tech_blog/blog30_KV_Cache_Compression_in_TensorRT-LLM.md)** · `Repo` · Jun Yang / LinkedIn · *2026-10-14* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Jun Yang. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7515159422034219008 -->
- **[Studying LLM Systems Without GPUs ](https://studying-llm-systems-without-gpus.readthedocs.io/en/latest/index.html)** · `Blog` · Kiwan Maeng / LinkedIn · *2026-10-11* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Kiwan Maeng. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7514297049626898432 -->
- **[One Block, Multiple Depths: Recurrent Vision Transformers with Depth-Programmed Experts](https://www.adrianbulat.com/universal-recurrent-vit)** · `Blog` · Adrian Bulat / LinkedIn · *2026-10-09* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Adrian Bulat. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7512886643435999233 -->
- **[We turned Claude Code, Codex, Hermes, Pi, OpenCode and other coding harnesses into RL environments.](https://huggingface.co/spaces/FineEnvs/multi-harness-rl)** · `Blog` · Clem Delangue 🤗 / LinkedIn · *2026-10-05* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Clem Delangue 🤗. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7511881380029685760 -->
- **[Production-ready Distributed Inference with Ray Serve](https://www.anyscale.com/events/2026/11/05/production-ready-distributed-inference-with-ray-serve)** · `Blog` · Robert Nishihara / LinkedIn · *2026-10-02* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Robert Nishihara. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7507130777437011968 -->
- **[Building Pinterest’s VLM Serving Stack on NVIDIA Dynamo](https://medium.com/pinterest-engineering/building-pinterests-vlm-serving-stack-on-nvidia-dynamo-0dce6e93d0f3)** · `Blog` · Kartik Paramasivam / LinkedIn · *2026-09-19* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Kartik Paramasivam. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7507273786153549824 -->
- **[Making attention sparse is not enough for million-token LLMs.](https://arxiv.org/abs/2603.28458)** · `Paper` · Bhoop Singh Gurjar / LinkedIn · *2026-09-20* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Bhoop Singh Gurjar. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7494791429102174208 -->
- **[What's the difference between NVFP4 and MXFP4?](https://www.linkedin.com/feed/update/urn:li:activity:7494791429102174208/)** · `Blog` · Lewis Won / LinkedIn · *2026-08-16* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Lewis Won. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7503968187734970368 -->
- **[Brother, can you spare a token?](https://medium.com/pinterest-engineering/building-pinterests-vlm-serving-stack-on-nvidia-dynamo-0dce6e93d0f3)** · `Blog` · Soam Acharya / LinkedIn · *2026-09-11* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Soam Acharya. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7503817469833338880 -->
- **[I’ve been exploring 𝗹𝗺-𝗱 for a while now, and what interests me most is how it addresses some of the problems I’ve experienced while running infere](https://www.linkedin.com/feed/update/urn:li:activity:7503817469833338880/)** · `Blog` · Isreal Urephu / LinkedIn · *2026-09-10* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Isreal Urephu. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7503193010059460608 -->
- **[New blog is out: vLLM x AgentX: Optimizing for Real-World Agentic Serving.](https://vllm.ai/blog/2026-09-08-vllm-agentx)** · `Blog` · vLLM / LinkedIn · *2026-09-08* · ⚠️unverified
  Saved by the owner from a LinkedIn post by vLLM. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7502340461613731840 -->
- **[LLM-D: From GPU Memory to Disaggregated LLM Inference](https://medium.com/stackademic/llm-d-from-gpu-memory-to-disaggregated-llm-inference-6cfed063dbe2)** · `Blog` · Ashwin Sridharan / LinkedIn · *2026-09-06* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Ashwin Sridharan. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7501693135228416000 -->
- **[KV Cache Optimization: Memory Efficiency for Production LLMs](https://introl.com/blog/kv-cache-optimization-memory-efficiency-production-llms-guide)** · `Blog` · vidya pandey / LinkedIn · *2026-09-04* · ⚠️unverified
  Saved by the owner from a LinkedIn post by vidya pandey. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7502408287699718144 -->
- **[How does batching work in LLM inference?](https://www.linkedin.com/feed/update/urn:li:activity:7502408287699718144/)** · `Blog` · Lewis Won / LinkedIn · *2026-09-06* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Lewis Won. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7500590548605657089 -->
- **[The State of FP8 KV-Cache and Attention Quantization in vLLM](https://vllm.ai/blog/2026-04-22-fp8-kvcache)** · `Blog` · Atharva Arbat / LinkedIn · *2026-09-01* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Atharva Arbat. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7499026379485659136 -->
- **[⚙️ (𝐏𝐫𝐢𝐦𝐞𝐫) 𝐋𝐚𝐭𝐞𝐧𝐭𝐌𝐨𝐄: 𝐇𝐚𝐫𝐝𝐰𝐚𝐫𝐞-𝐀𝐰𝐚𝐫𝐞 𝐄𝐱𝐩𝐞𝐫𝐭 𝐒𝐜𝐚𝐥𝐢𝐧𝐠 • http://latent-moe.aman.ai - LatentMoE (https://lnkd.in](https://aman.ai/primers/ai/mixture-of-experts/#latentmoe-hardware-aware-expert-scaling-in-a-latent-space)** · `Blog` · Aman Chadha / LinkedIn · *2026-08-28* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Aman Chadha. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7501267398830882817 -->
- **[Inference Engineering and Machine Learning courses](https://www.inference-engineering.xyz/)** · `Blog` · Sandipan K. / LinkedIn · *2026-09-03* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Sandipan K.. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7499288469278568450 -->
- **[⚙️ (𝐏𝐫𝐢𝐦𝐞𝐫) 𝐋𝐚𝐭𝐞𝐧𝐭𝐌𝐨𝐄: 𝐇𝐚𝐫𝐝𝐰𝐚𝐫𝐞-𝐀𝐰𝐚𝐫𝐞 𝐌𝐢𝐱𝐭𝐮𝐫𝐞 𝐨𝐟 𝐄𝐱𝐩𝐞𝐫𝐭𝐬 𝐒𝐜𝐚𝐥𝐢𝐧𝐠 • http://latent-moe.aman.ai - Late](https://aman.ai/primers/ai/mixture-of-experts/#latentmoe-hardware-aware-expert-scaling-in-a-latent-space)** · `Blog` · Aman Chadha / LinkedIn · *2026-08-29* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Aman Chadha. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7498945001259737088 -->
- **[One user pastes a 100-page PDF into your LLM app, and suddenly every other user's chat stutters.](https://courses.vizuara.ai/)** · `Blog` · Sreedath Panat / LinkedIn · *2026-08-28* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Sreedath Panat. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7494646864689102848 -->
- **[Why Chunked Pipeline Parallelism Can Beat Expert Parallelism for LLM Prefill One of the most interesting problems in serving large Mixture-of-Experts](https://www.linkedin.com/feed/update/urn:li:activity:7494646864689102848/)** · `Blog` · Bhoop Singh Gurjar / LinkedIn · *2026-08-16* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Bhoop Singh Gurjar. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7496596103170138113 -->
- **[Great collaboration by Univ of Washington + Univ of Virginia on this one.](https://www.linkedin.com/feed/update/urn:li:activity:7496596103170138113/)** · `Blog` · Brian Flannery / LinkedIn · *2026-08-21* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Brian Flannery. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7495511398479855616 -->
- **[How is everyone running Qwen3.8-27B locally?](https://www.linkedin.com/feed/update/urn:li:activity:7495511398479855616/)** · `Blog` · Ash Lewis’ post / LinkedIn · *2026-08-18* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Ash Lewis’ post. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7495619223881244672 -->
- **[DFlash 2: Keep Drafting Parallel](https://inco.ai/blog/dflash2/)** · `Blog` · Song Han / LinkedIn · *2026-08-18* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Song Han. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7492878132564176896 -->
- **[The case for disaggregated LLM serving | Doubleword](https://blog.doubleword.ai/when-to-disaggregate)** · `Blog` · Fergus Finn / LinkedIn · *2026-08-11* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Fergus Finn. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7494156365251178497 -->
- **[Distributed RL post-training is notoriously fragmented.](https://llm-d.ai/blog/rl-post-training-co-operative-time-slicing)** · `Blog` · Poonam Lamba / LinkedIn · *2026-08-14* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Poonam Lamba. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7493752876805017600 -->
- **[Efficient Decode Context Parallelism with vLLM for Long Context Workloads](https://vllm.ai/blog/2026-08-07-decode-context-parallelism)** · `Blog` · Seonghee L. / LinkedIn · *2026-08-13* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Seonghee L.. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7493699333763141632 -->
- **[What happens when a GPU reads memory | Doubleword](https://blog.doubleword.ai/what-happens-when-a-gpu-reads-memory)** · `Blog` · Fergus Finn / LinkedIn · *2026-08-13* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Fergus Finn. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7492310667035582465 -->
- **[How PagedAttention Makes KV Cache Management More Efficient in vLLM](https://medium.com/@shirleyzhai521/how-pagedattention-makes-kv-cache-management-more-efficient-in-vllm-f3986eb8c8a2?postPublishedType=initial)** · `Blog` · Yingjiao(Shirley) Zhai / LinkedIn · *2026-08-09* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Yingjiao(Shirley) Zhai. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7491743718165655552 -->
- **[How Continuous Batching Improves LLM Serving Throughput in vLLM](https://medium.com/@shirleyzhai521/how-continuous-batching-improves-llm-serving-throughput-in-vllm-85ddb0237018?postPublishedType=initial)** · `Blog` · Yingjiao(Shirley) Zhai / LinkedIn · *2026-08-08* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Yingjiao(Shirley) Zhai. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7491715423088824320 -->
- **[this is probably my favorite article ive written.](https://jino-rohit.github.io/blogs/16_llm_profiling.html)** · `Blog` · Jino Rohit / LinkedIn · *2026-08-08* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Jino Rohit. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7491443048388886528 -->
- **[NVIDIA did it again!](https://www.linkedin.com/feed/update/urn:li:activity:7491443048388886528/)** · `Blog` · Avi Chawla / LinkedIn · *2026-08-07* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Avi Chawla. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7490786892515409920 -->
- **[we just released a new blog "Training a coding agent using the OpenCode harness in remote HF sandboxes with TRL and OpenEnv" you can take a real codin](https://huggingface.co/blog/sergiopaniego/trl-openenv-harness-training)** · `Blog` · Sergio Paniego Blanco / LinkedIn · *2026-08-05* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Sergio Paniego Blanco. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Inference and serving, LinkedIn saved post

<!-- resource-id: linkedin-saved-7489751313518333953 -->
- **[We made DeepSeek V4 Flash 3× faster on the same hardware It’s now available in the RunInfra (YC F26) Catalog No retraining.](https://www.linkedin.com/feed/update/urn:li:activity:7489751313518333953/)** · `Blog` · Osama Jaber / LinkedIn · *2026-08-02* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Osama Jaber. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Inference and serving, LinkedIn saved post

### X review · November 2026

<!-- resource-id: efficient-inference-serving__speculative-encoding-many-to-many-cache-translation -->
- **[Speculative Encoding: Many-to-Many Cache Translation](https://labs.baseten.co/articles/speculative-encoding-many-to-many-cache-translation)** · `Blog` · Ben Geist, Thomas Villeneuve / Base Labs & Ramp Labs · *2026-11-25* · ⭐
  Introduces one shared 2.35B encoder–decoder that translates hidden states among seven models from four families, covering all 42 directions without training one translator per pair. The reported experiments retain 96.9% of native target accuracy up to 8K tokens; at longer contexts translation reduces time-to-first-token, and a query-conditioned cache compressor can shrink the transferred cache by up to 128×, with results tied to the paper's tasks and hardware.
  *Key concepts:* KV-cache translation, Cross-model communication, Prefill reuse, Cache compression, Multi-agent systems

<!-- resource-id: efficient-inference-serving__building-inference-server-streaming -->
- **[Building an inference server from scratch, Part #2: streaming](https://adityabharadwaj198.github.io/blog/2026/11/14/building-an-inference-server-from-scratch-2.html)** · `Blog` · Aditya Bharadwaj · *2026-11-14*
  Adds server-sent-event token streaming to a small Qwen3-4B server and carefully separates perceived latency from total generation time: first text arrives in about 0.24 seconds in the author's Mac setup, but throughput is unchanged. The article also fixes a multi-byte Unicode streaming bug, measures the negligible cost of re-decoding the completion, and shows why unbatched concurrent requests divide rather than increase aggregate throughput.
  *Key concepts:* Token streaming, Time to first token, Server-sent events, Unicode tokenization, Continuous batching

### LinkedIn review · November 2026

<!-- resource-id: efficient-inference-serving__validated-kubernetes-runtime-nvidia-dynamo -->
- **[Build a Validated Kubernetes Runtime for NVIDIA Dynamo](https://developer.nvidia.com/blog/build-a-validated-kubernetes-runtime-for-nvidia-dynamo/)** · `Blog` · Stefan Schimanski, Jamie Li, Yuan Chen / NVIDIA · *2026-10-30*
  Shows how NVIDIA AICR packages Dynamo 1.4.2 with pinned GPU drivers, DRA, gang scheduling, health checks, Prometheus, and optional Gateway API components, then snapshots, renders, deploys, and validates that runtime before model workloads are installed. It also distinguishes Dynamo Frontend routing from Gateway API/EPP routing while both consume live KV-cache events; the concrete versions and topology are a reproducible vendor recipe, not timeless Kubernetes guidance.
  *Key concepts:* NVIDIA Dynamo, Kubernetes, KV-cache routing, AICR, Inference infrastructure

### X reposts

<!-- resource-id: x-repost-2131296350713319850 -->
- **[How GPUs share a long context during inference](https://x.com/divsvash/status/2131296350713319850)** · `Post` · @divsvash on X · *2026-12-11* · ⚠️unverified
  The recommended article examines how a serving system can divide work across GPUs when a prompt is too long for a single device to process efficiently.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2129362472255799382 -->
- **[Routing inference requests across caches, hardware and regions](https://x.com/ekzhang1/status/2129362472255799382)** · `Post` · @ekzhang1 on X · *2026-12-06*
  Eric Zhang examines why a request can finish sooner on a busy server that has its prefix cached. The best route depends on queue depth, hardware, network distance and the latency target.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2127794447152795796 -->
- **[Building an inference engine one optimization at a time](https://x.com/GuyOnWifi/status/2127794447152795796)** · `Post` · @GuyOnWifi on X · *2026-12-01*
  The author records each optimization as a separate commit and benchmarks the decoder on an RTX 3060. Readers can trace which changes contributed to the reported speedup.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2123723211602891249 -->
- **[Four readings on decoding from first principles](https://x.com/cheese_cakee_9/status/2123723211602891249)** · `Post` · @cheese_cakee_9 on X · *2026-11-20*
  A reading list starts with inference arithmetic and Flash-Decoding to explain where time and memory go during autoregressive generation.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2120083791226294327 -->
- **[Zero to SGLang, a written course](https://x.com/YichiZ03/status/2120083791226294327)** · `Post` · @YichiZ03 on X · *2026-11-10*
  The authors announce a free course that introduces inference infrastructure through SGLang and its implementation.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2117989442090598798 -->
- **[Optimizing DeepSeek V4.1 Flash 1017](https://x.com/thealexker/status/2117989442090598798)** · `Blog` · Alex Ker / @thealexker on X · *2026-11-04*
  Alex Ker explains how fusing GPU kernels, overlapping launches and reducing CPU work can lower serving latency. The article connects each optimization to how the model moves data and schedules work on the hardware.
  *Key concepts:* Kernel fusion, DeepSeek, Inference

<!-- resource-id: x-repost-2115859011346342107 -->
- **[How Cerebras serves multi-trillion-parameter models](https://x.com/seanlie/status/2115859011346342107)** · `Post` · @seanlie on X · *2026-10-30*
  The post breaks down the memory, communication and computation required to distribute the weights and serve a model too large for one device.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2112703311933747347 -->
- **[Comparing vLLM and DeepInfer](https://x.com/vllm_project/status/2112703311933747347)** · `Post` · @vllm_project on X · *2026-10-21* · ⚠️unverified
  The post attributes competitive decode throughput to wide expert parallelism and expert load balancing. The reported comparison depends on the models, hardware and workloads tested.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2112554879206273240 -->
- **[A companion walkthrough for an inference repository](https://x.com/KranenKyle/status/2112554879206273240)** · `Post` · @KranenKyle on X · *2026-10-20* · ⚠️unverified
  Kyle Kranen points readers to a Chinese-language article with implementation details that complement the code repository.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2112272656217297224 -->
- **[Serving models beyond a trillion parameters](https://x.com/philipkiely/status/2112272656217297224)** · `Post` · @philipkiely on X · *2026-10-20* · ⚠️unverified
  The post examines the routing and communication problems that appear as wider models spread their experts across many accelerators.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2102485768942080174 -->
- **[The systems side of inference speed](https://x.com/techNmak/status/2102485768942080174)** · `Post` · @techNmak on X · *2026-09-23* · ⚠️unverified
  A discussion of serving overhead and why model execution explains only part of request latency.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2101322427078938991 -->
- **[Reading SGLang source code](https://x.com/YichiZ03/status/2101322427078938991)** · `Post` · @YichiZ03 on X · *2026-09-19* · ⚠️unverified
  New course chapters walk through the internals of an inference engine.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2100601419695046695 -->
- **[When prefill and decode should stay together](https://x.com/RedHat_AI/status/2100601419695046695)** · `Post` · @RedHat_AI on X · *2026-09-17* · ⚠️unverified
  The post uses an example with a short input and a long output to illustrate the cost of splitting serving phases.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2100243812790796297 -->
- **[Routing prefill and decode](https://x.com/RedHat_AI/status/2100243812790796297)** · `Post` · @RedHat_AI on X · *2026-09-16* · ⚠️unverified
  The two phases benefit from different placements because they have different cache and compute requirements.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2099448414685810725 -->
- **[What fits beside a 7B model on an H100?](https://x.com/techNmak/status/2099448414685810725)** · `Post` · @techNmak on X · *2026-09-14* · ⚠️unverified
  A memory-budget example starts with model weights and accounts for the space needed to run inference.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2099497434141356286 -->
- **[Cache-aware routing for vLLM](https://x.com/RedHat_AI/status/2099497434141356286)** · `Post` · @RedHat_AI on X · *2026-09-14* · ⚠️unverified
  Round-robin routing can send a repeated prefix to a replica that has not cached it.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2098403885094252715 -->
- **[Allocating eight GPUs for inference](https://x.com/navaneethvb/status/2098403885094252715)** · `Post` · @navaneethvb on X · *2026-09-11* · ⚠️unverified
  The post asks what else determines serving performance once a job has enough devices.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2097008871231672595 -->
- **[Mathematics for inference engineering](https://x.com/TheVixhal/status/2097008871231672595)** · `Post` · @TheVixhal on X · *2026-09-08* · ⚠️unverified
  A walkthrough of the calculations used to reason about model serving performance.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2090303084639777095 -->
- **[Multi-token prediction in Ling 3.0 Flash](https://x.com/jino_rohit/status/2090303084639777095)** · `Post` · @jino_rohit on X · *2026-08-20* · ⚠️unverified
  A walkthrough of how predicting several tokens can accelerate generation.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2088372085668315231 -->
- **[Kimi K3 in SGLang](https://x.com/YichiZ03/status/2088372085668315231)** · `Post` · @YichiZ03 on X · *2026-08-15* · ⚠️unverified
  Illustrated tutorials connect Kimi’s architecture to optimizations in the serving runtime.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2087218170067354032 -->
- **[A vLLM Office Hours recap](https://x.com/KVCache_AI/status/2087218170067354032)** · `Post` · @KVCache_AI on X · *2026-08-11* · ⚠️unverified
  Red Hat and the speakers review techniques from a session on serving large models.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2083185434645983657 -->
- **[DSpark arrives in Speculators](https://x.com/RedHat_AI/status/2083185434645983657)** · `Post` · @RedHat_AI on X · *2026-07-31* · ⚠️unverified
  A release announcement describes DSpark support and new speculative decoding artifacts.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2081604995980599676 -->
- **[Learning the basics of inference](https://x.com/Raman_bansal_/status/2081604995980599676)** · `Post` · @Raman_bansal_ on X · *2026-07-27* · ⚠️unverified
  A short reading recommendation for newcomers to inference systems.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2077795845962158194 -->
- **[Setting up Dynamo locally](https://x.com/jino_rohit/status/2077795845962158194)** · `Post` · @jino_rohit on X · *2026-07-16* · ⚠️unverified
  A repository note walks through a local environment for experimenting with inference infrastructure.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2076696728535789840 -->
- **[Orchestrating multiple inference backends](https://x.com/h100envy/status/2076696728535789840)** · `Post` · @h100envy on X · *2026-07-13* · ⚠️unverified
  An NVIDIA engineer discusses infrastructure that coordinates vLLM, SGLang and TensorRT-LLM.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2074179925725356498 -->
- **[DSpark speculative decoding in SGLang](https://x.com/ying11231/status/2074179925725356498)** · `Post` · @ying11231 on X · *2026-07-07* · ⚠️unverified
  A report on variable-length drafts and confidence-based decisions during generation.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2074204275392307403 -->
- **[Serving Grok across a large GPU fleet](https://x.com/h100envy/status/2074204275392307403)** · `Post` · @h100envy on X · *2026-07-07* · ⚠️unverified
  An SGLang engineer describes inference at the scale of a major production deployment.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2073693653101683157 -->
- **[Inside nano-vLLM](https://x.com/junupark_/status/2073693653101683157)** · `Post` · @junupark_ on X · *2026-07-05* · ⚠️unverified
  A walkthrough of a small inference engine uses a simpler implementation to explain serving concepts.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2072732126588596593 -->
- **[Efficient language-model inference, part one](https://x.com/smolix/status/2072732126588596593)** · `Post` · @smolix on X · *2026-07-03* · ⚠️unverified
  The first session of a five-part course introduces the costs involved in serving language models.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2071151490832666632 -->
- **[DSpark and the costs of faster decoding](https://x.com/bitpanda88/status/2071151490832666632)** · `Post` · @bitpanda88 on X · *2026-06-28* · ⚠️unverified
  The author considers the implications of higher speculative decoding throughput for the rest of the serving system.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2066560993178853707 -->
- **[DFlash support in SGLang Spec V2](https://x.com/zhijianliu/status/2066560993178853707)** · `Post` · @zhijianliu on X · *2026-06-15* · ⚠️unverified
  The release integrates a block-diffusion approach to generating speculative drafts.
  *Key concepts:* Inference

<!-- resource-id: x-repost-2047612408923873719 -->
- **[vLLM-Lens for interpretability at scale](https://x.com/Alan_Cooney_/status/2047612408923873719)** · `Post` · @Alan_Cooney_ on X · *2026-04-24* · ⚠️unverified
  The release describes a tool for studying internal model behavior with a high-throughput inference engine.
  *Key concepts:* Inference

### LinkedIn saved posts

<!-- resource-id: linkedin-saved-7528179718030864384 -->
- **[Agent-aware prefill and decode scheduling](https://www.linkedin.com/feed/update/urn:li:activity:7528179718030864384/)** · `Post` · LinkedIn saved · Hanchen Li · *—* · ⚠️unverified
  The authors use the sequence of requests generated by agents to adjust how servers allocate prefill and decode work. They report lower latency in the workloads tested.
  *Key concepts:* Inference

<!-- resource-id: linkedin-saved-7521077904743657472 -->
- **[Coordinating a GPU fleet with NVIDIA Dynamo](https://www.linkedin.com/feed/update/urn:li:activity:7521077904743657472/)** · `Post` · LinkedIn Saved · Shashvath Bhaskar · *—* · ⚠️unverified
  An overview of how Dynamo places requests across inference engines such as vLLM, SGLang and TensorRT-LLM.
  *Key concepts:* Inference

<!-- resource-id: linkedin-saved-7523783824573509632 -->
- **[Bringing inference engineering to a Mac](https://www.linkedin.com/feed/update/urn:li:activity:7523783824573509632/)** · `Post` · LinkedIn Saved · Zhang Jiejing · *—* · ⚠️unverified
  An engineer explores which techniques from datacenter GPU serving transfer to running models locally on a personal computer.
  *Key concepts:* Inference

<!-- resource-id: linkedin-saved-7522960186748334080 -->
- **[Benchmarking inference with NVIDIA AIPerf](https://www.linkedin.com/feed/update/urn:li:activity:7522960186748334080/)** · `Post` · LinkedIn Saved · Tarun Sharma · *—* · ⚠️unverified
  A guide connects GPU utilization to throughput and latency measurements for inference deployments.
  *Key concepts:* Inference
