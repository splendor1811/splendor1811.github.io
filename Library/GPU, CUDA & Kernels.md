# GPU, CUDA & Kernels

[[Library|← Back to Library index]] · Related: [[Distributed Training]] · [[Inference & Serving]]

Curated resources for going deep on GPU programming — from CUDA fundamentals and parallel-computing courses through matmul/GEMM kernel engineering, Triton, FlashAttention internals, and PyTorch profiling. Emphasis is on understanding the hardware (memory hierarchy, warps, tensor cores) and translating that into fast kernels.

### FlashAttention internals
<!-- resource-id: efficient-inference-serving__flash-attn -->
- **[FLASH ATTN](https://hebiao064.github.io/flash-attn#what-is-flash-attention)** · `Paper` · Unknown · *2026-08-24* · ⭐
  FLASH ATTN TUTORIAL
  *Key concepts:* —

<!-- resource-id: gpu-cuda-kernels__visualize-flashattention-to-understand-memory -->
- **[Visualize FlashAttention to understand (memory)](https://winterrykim.github.io/blog/2026/training-lm-from-scratch-part2-flashattention-memory/)** · `Blog` · winterrykim.github.io · *2026-06-23*
  Explains how FlashAttention avoids materializing the full attention-score matrix in device memory, using tiling, online softmax, and selective recomputation to reach identical results with far better memory access patterns.
  *Key concepts:* IO-awareness, online softmax, tiling strategy, log-sum-exp (LSE) saving, backward recomputation tradeoff, FlashAttention-2 loop reordering

<!-- resource-id: gpu-cuda-kernels__flash-attention-series-mastering-softmax -->
- **[Flash Attention Series — Mastering Softmax](https://jino-rohit.github.io/blogs/05_softmax.html)** · `Blog` · jino-rohit.github.io · *2026-04-09*
  Walks through four progressively optimized softmax implementations that underpin FlashAttention, from naive to safe to online to blocked softmax, showing how each reduces HBM access and improves stability.
  *Key concepts:* numerical stability (max-subtraction), online softmax, blocked softmax, HBM vs SRAM tradeoffs, rescaling factor, parallel GPU computation

<!-- resource-id: gpu-cuda-kernels__flash-attention-derived-and-coded-from-first-principles-with-triton-video -->
- **[Flash Attention derived and coded from first principles with Triton (video)](https://www.youtube.com/watch?v=zy8ChVd_oTM)** · `Video` · YouTube (Umar Jamil) · *—* · ⚠️unverified
  A long-form tutorial deriving the FlashAttention algorithm mathematically from first principles and then implementing forward and backward passes as Triton kernels step by step.
  *Key concepts:* attention math derivation, online/safe softmax, tiling & blocks, Triton kernel programming, forward & backward pass, GPU memory hierarchy

<!-- resource-id: gpu-cuda-kernels__kda-doesn-t-care-about-the-future -->
- **[KDA Doesn't Care About the Future](https://drisspg.github.io/nuggets/KDA-Future-Token-Leakage)** · `Blog` · drisspg · *2026-09-15*
  Investigates how a chunked Kimi Delta Attention implementation can introduce a subtle train–inference causality mismatch through numerical choices. Connects recurrent and chunkwise formulations to kernel engineering and describes using TorchTitan to test whether a model can exploit the mismatch.
  *Key concepts:* Kimi Delta Attention, Causality, Numerical precision, Chunkwise recurrence, Train-inference mismatch

<!-- resource-id: gpu-cuda-kernels__flashattention-4-from-scratch-to-near-sota-in-60-diagrams-cuda-ptx -->
- **[FlashAttention-4 from Scratch to Near-SOTA in 60 Diagrams (CUDA/PTX)](https://iaroslavelistratov.github.io/b200-attention)** · `Blog` · Iaroslav Elistratov · *2026-08-28*
  Develops dense, non-causal BF16 attention with head dimension 128 through fourteen CUDA/PTX kernels on B200. Covers tensor-memory layouts, specialization, pipelining, softmax optimization, and persistent scheduling, then integrates a kernel into video generation. Reports up to 94.4% of same-run stock FA4 performance on selected 4K–16K cases; implementations use their preferred layouts and exclude input conversion.
  *Key concepts:* Blackwell B200, Tensor memory, Warp specialization, Online softmax, Persistent kernels

<!-- resource-id: gpu-cuda-kernels__flashkda-v1-a-deep-dive -->
- **[FlashKDA v1: A Deep Dive](https://github.com/MoonshotAI/FlashKDA/blob/master/docs/20260420-flashkda-v1-deep-dive.md)** · `Blog` · Yutian Chen, Zhiyuan Li, Yucheng Wang and Ming Wei / Moonshot AI · *2026-04-20*
  Explains the FlashKDA v1 design through small chunks, separate token-parallel and recurrent stages, and selective precision choices. The report connects gate ranges, matrix-inversion cost, shared-memory use, and register-level data movement to kernel design. Its speed and accuracy statements come from the authors' tests, not an independently reproduced guarantee.
  *Key concepts:* Kimi Delta Attention, Chunked recurrence, Kernel fusion, Mixed precision, Register-file transposes


### CUDA fundamentals & courses
<!-- resource-id: gpu-cuda-kernels__cuda-course-infatoshi -->
- **[CUDA Course (Infatoshi)](https://github.com/Infatoshi/cuda-course/tree/master)** · `Repo` · GitHub · *—*
  A comprehensive, structured CUDA programming course (Ubuntu/Linux-oriented) that takes learners from GPU basics through advanced kernel optimization, aiming to lower the barrier into high-performance computing.
  *Key concepts:* GPU architecture, CUDA kernel development, memory/bandwidth optimization, matmul optimization, PyTorch extensions & Triton, cuBLAS/cuDNN

<!-- resource-id: gpu-cuda-kernels__advanced-cuda-learning-curated-thread-comments -->
- **[Advanced CUDA learning (curated thread + comments)](https://x.com/goyal__pramod/status/2071642403023507498)** · `Blog` · X (Twitter) · *—* · ⚠️unverified
  A crowd-sourced thread curating advanced CUDA learning resources, with commenters adding books, courses, kernel repos, and blog posts for going beyond the basics.
  *Key concepts:* advanced CUDA, kernel optimization, learning roadmap, community-curated resources

<!-- resource-id: gpu-cuda-kernels__gpu-mode-youtube-channel -->
- **[GPU Mode (YouTube channel)](https://www.youtube.com/channel/UCJgIbYl6C5no72a0NUAPcTA)** · `Video` · YouTube · *—* · ⚠️unverified
  The channel of the GPU Mode (formerly CUDA Mode) community, hosting lecture-style talks on GPU programming, CUDA, Triton, performance optimization, and ML systems from practitioners and researchers.
  *Key concepts:* CUDA, Triton, kernel optimization, GPU performance, ML systems, community lectures

<!-- resource-id: gpu-cuda-kernels__stanford-cs149-parallel-computing -->
- **[Stanford CS149: Parallel Computing](https://www.youtube.com/playlist?list=PLoROMvodv4rMp7MTFr4hQsDEcX7Bx6Odp)** · `Course` · YouTube (Stanford, Kayvon Fatahalian & Kunle Olukotun) · *2023* · ⚠️unverified
  Stanford's undergraduate parallel-computing course (2023 offering), covering the principles and practice of programming parallel machines including multicore CPUs and GPUs.
  *Key concepts:* parallel programming models, SIMD/SIMT, multicore & GPU architecture, work distribution & scheduling, memory & synchronization, performance analysis

<!-- resource-id: gpu-cuda-kernels__the-feynman-gpu-lectures -->
- **[The Feynman GPU Lectures](https://www.dcbaslani.xyz/blog/gpu_masterclass/)** · `Blog` · dcbaslani.xyz · *2026-06-05*
  A progressive masterclass that builds GPU understanding from transistors and logic gates up through complete matrix-multiply implementations, tracing tensor-core evolution to Blackwell's fifth generation.
  *Key concepts:* SIMT execution & warps, memory-hierarchy latency & occupancy, tensor core evolution (WMMA→WGMMA→tcgen05), Blackwell TMEM, TMA & mbarrier async engines, FP4/microscaling precision tradeoffs

<!-- resource-id: gpu-cuda-kernels__different-cuda-cores-and-tensor-cores-wmma -->
- **[Different CUDA Cores and Tensor Cores (WMMA)](https://jino-rohit.github.io/blogs/04_wmma.html)** · `Blog` · jino-rohit.github.io · *2026-03-21*
  Introduces tensor cores and CUDA's warp-level WMMA API for high-performance matrix operations, with a complete working example of warp-level matrix multiplication.
  *Key concepts:* tensor cores (Volta), WMMA API (CUDA 9.0), fragment class, tile sizes (16×16×16), load/mma/store_matrix_sync, FMA throughput vs CUDA cores

<!-- resource-id: gpu-cuda-kernels__lecture-75-scaleml-series-gpu-programming-fundamentals-thunderkittens -->
- **[ Lecture 75 [ScaleML Series] GPU Programming Fundamentals + ThunderKittens](https://www.youtube.com/watch?v=Cl2B_hmg4gA&list=PLgE2fNm9NzK1yvZcVzuZXreyMB42AVeGl&index=5)** · `Blog` · ScaleML · *2026-08-06*
  Fundamental of GPU Programming
  *Key concepts:* —

<!-- resource-id: gpu-cuda-kernels__outperforming-cublas-on-b200 -->
- **[Outperforming cuBLAS on B200](https://www.paulwillchan.com/articles/outperforming-cublas-b200)** · `Blog` · Unknown · *2026-08-06* · ⚠️ unverified
  Outperforming cuBLAS on B200
  *Key concepts:* —

<!-- resource-id: gpu-cuda-kernels__special-topics-in-kernels-rl-reward-hacking-in-agents-daniel-han-unsloth -->
- **[ Special Topics in Kernels, RL, Reward Hacking in Agents — Daniel Han, Unsloth](https://www.youtube.com/watch?v=uIiA6DquRiE)** · `Video` · Daniel Han · *2026-08-06*
  Daniel Han Unsloth Kernel session
  *Key concepts:* —

<!-- resource-id: gpu-cuda-kernels__worklog-optimising-gemm-on-nvidia-h100-for-cublas-like-performance-wip -->
- **[Worklog: Optimising GEMM on NVIDIA H100 for cuBLAS-like Performance (WIP)](https://hamzaelshafie.bearblog.dev/worklog-optimising-gemm-on-nvidia-h100-for-cublas-like-performance-wip/)** · `Blog` · Hamza's Blog · *2026-08-08*
  Worklog: Optimising GEMM on NVIDIA H100 for cuBLAS-like Performance
  *Key concepts:* —

<!-- resource-id: gpu-cuda-kernels__inside-nvidia-gpus-anatomy-of-high-performance-matmul-kernels -->
- **[Inside NVIDIA GPUs: Anatomy of high performance matmul kernels](https://www.aleksagordic.com/blog/matmul)** · `Blog` · Aleksa Gordić · *2025-09-29*
  Builds from NVIDIA GPU memory and compute architecture through PTX/SASS and synchronous warp tiling to asynchronous Hopper matmul pipelines. Explains how tensor cores, TMA transfers, overlap, and tile scheduling interact; hardware-specific results should be read in that context.
  *Key concepts:* GPU memory hierarchy, PTX/SASS, warp tiling, tensor cores, TMA, asynchronous pipelines, tile scheduling

<!-- resource-id: gpu-cuda-kernels__ai-chip-architectures -->
- **[AI Chip Architectures](https://www.jacobpeake.com/ai-chip-architectures)** · `Blog` · Jacob · *2026-08-23*
  AI Chip Architectures
  *Key concepts:* —

<!-- resource-id: gpu-cuda-kernels__gpu-mode-lecture-materials -->
- **[GPU MODE Lecture Materials](https://github.com/gpu-mode/lectures)** · `Repo` · GPU MODE contributors · *—*
  A structured collection of slides, notebooks, and code accompanying GPU MODE lectures. The index provides a route through profiling, CUDA programming, hardware behavior, and kernel optimization; linked lectures were not individually reviewed.
  *Key concepts:* CUDA, GPU programming, Profiling, Kernel optimization, GPU MODE

<!-- resource-id: gpu-cuda-kernels__introduction-to-cuda-c -->
- **[Introduction to CUDA C++](https://olcf.ornl.gov/calendar/introduction-to-cuda-c)** · `Course` · OLCF / ORNL and NERSC · *2019-12-11*
  A workshop introduction to writing and launching CUDA kernels, managing host-device data movement, and organizing threads. The event page links instructional materials and exercises for GPU programming.
  *Key concepts:* CUDA, GPU programming, Thread hierarchy, Memory transfers, Parallel computing

<!-- resource-id: gpu-cuda-kernels__gpu-performance-engineering-resources -->
- **[GPU Performance Engineering Resources](https://github.com/wafer-ai/gpu-perf-engineering-resources)** · `Repo` · Wafer AI · *—*
  An ordered reading curriculum spanning request-level inference, GPU architecture, kernels, serving engines, and distributed systems. It emphasizes primary papers, documentation, and implementation repositories as a practical path into performance engineering.
  *Key concepts:* GPU programming, Kernel optimization, Inference serving, Distributed systems, Reading list

<!-- resource-id: gpu-cuda-kernels__compilers-for-machine-learning-project-course-syllabus -->
- **[Compilers for Machine Learning — project-course syllabus](https://gist.github.com/geohot/4768597d9dc536446ee2d5de1f29e89d)** · `Course` · George Hotz / geohot · *—*
  A project-based syllabus for building an ML compiler from elementary tensor programs toward GPU training workloads. Covers intermediate representations, rewriting, code generation, fusion, memory hierarchy, and automatic differentiation; this is a proposed course specification, not a completed set of public lectures.
  *Key concepts:* ML compilers, Intermediate representation, Kernel fusion, Automatic differentiation, GPU programming

<!-- resource-id: gpu-cuda-kernels__gpu-architecture-llm-inference-handbook -->
- **[GPU architecture — LLM Inference Handbook](https://handbook.modular.com/kernel-optimization/gpu-architecture-fundamentals)** · `Blog` · Modular · *—*
  Connects the programming hierarchy of threads, warps, blocks, and grids to the GPU's physical compute and memory resources. Builds the mental model needed to reason about occupancy, bandwidth, register pressure, and shared-memory constraints before tuning kernels.
  *Key concepts:* GPU architecture, Warps, Memory hierarchy, Occupancy, Kernel optimization

<!-- resource-id: gpu-cuda-kernels__triton-notes -->
- **[Triton Notes](https://junupark.xyz/triton-notes)** · `Blog` · Junu Park · *—*
  Introduces Triton's block-oriented programming model by contrasting it with explicit per-thread CUDA reasoning. Uses vector addition and matrix multiplication to build intuition for tiles, shapes, host/device roles, and compiler-managed mapping to GPU threads.
  *Key concepts:* Triton, GPU programming, Tiling, Array programming, Matrix multiplication

<!-- resource-id: gpu-cuda-kernels__why-is-pytorch-compile-so-fast -->
- **[Why is PyTorch compile so fast?](https://developers.redhat.com/articles/2026/07/24/why-is-pytorch-compile-so-fast)** · `Blog` · Morrison Turnansky / Red Hat · *2026-07-24*
  Explains how PyTorch Inductor can fuse dependent operations into fewer Triton kernels. The opening discussion connects reduced intermediate-memory traffic and kernel-launch overhead to performance, without making the article's best-case speedup a general promise.
  *Key concepts:* torch.compile, Inductor, Kernel fusion, Triton, Launch overhead

<!-- resource-id: gpu-cuda-kernels__what-happens-when-you-run-a-cuda-kernel -->
- **[What happens when you run a CUDA kernel](https://fergusfinn.com/blog/what-happens-when-you-run-a-gpu-kernel)** · `Blog` · Fergus Finn · *2026-06-29*
  Follows a small vector-addition program through CUDA compilation and toward device execution. The inspected sections distinguish host code, PTX, SASS, and the compiler-driver pipeline, giving systems context for what a kernel launch hides.
  *Key concepts:* CUDA execution, PTX, SASS, Compiler pipeline, Kernel launches

<!-- resource-id: gpu-cuda-kernels__sass-king-part-1-reading-nvidia-sass-from-first-principles -->
- **[SASS King, Part 1: Reading NVIDIA SASS from First Principles](https://florianmattana.com/posts/sass_king)** · `Blog` · Florian Mattana · *2026-04-17*
  An exploratory SM120 kernel-reading guide using controlled source changes and disassembly comparisons. Introduces register classes, instruction scheduling, dependency scoreboards, fusion, and loop expansion, then offers a checklist for locating expensive regions in generated code. The most reusable contribution is the investigative method; architecture-specific capacities and reverse-engineering hypotheses should not be treated as universal hardware guarantees.
  *Key concepts:* SASS, Disassembly, Scoreboards, Register pressure, Controlled experiments

<!-- resource-id: gpu-cuda-kernels__gpu-puzzles -->
- **[GPU Puzzles](https://github.com/srush/GPU-Puzzles)** · `Repo` · Sasha Rush · *—*
  A beginner-oriented sequence of small Numba CUDA exercises that makes thread indexing and memory access visible. Progresses from elementwise maps, guards, and broadcasting to shared-memory reductions, convolution, and tiled matrix multiplication. Reference outputs and access-count visualizations support hands-on reasoning; unfinished exercise cells deliberately show failing checks until the learner supplies a kernel.
  *Key concepts:* CUDA exercises, Numba, Thread indexing, Shared memory, Tiled matrix multiplication

<!-- resource-id: gpu-cuda-kernels__modern-gpu-programming-for-mlsys -->
- **[Modern GPU Programming for MLSys](https://mlc.ai/modern-gpu-programming-for-mlsys)** · `Book` · MLC / Carnegie Mellon Machine Learning Systems course series · *—*
  An open textbook organized from GPU execution and memory layouts through the TIRx programming model to staged Blackwell GEMM and FlashAttention implementations. Its curriculum connects asynchronous transfers, barriers, persistent scheduling, warp specialization, and two-CTA clusters, with appendices for profiling and debugging. A useful roadmap for moving from hardware concepts to complete kernels.
  *Key concepts:* Blackwell, TIRx, TMA, TMEM, GEMM, FlashAttention


### Matmul & kernel engineering
<!-- resource-id: gpu-cuda-kernels__inside-nvidia-gpus-anatomy-of-high-performance-matmul-kernels-2 -->
- **[Inside NVIDIA GPUs: Anatomy of high performance matmul kernels](https://www.aleksagordic.com/blog/matmul)** · `Blog` · Aleksa Gordić · *2025-09-29*
  Explains the hardware and programming techniques behind NVIDIA matmul kernels, including memory hierarchy, synchronous warp tiling, and asynchronous Hopper tensor-core pipelines. This is the same article as the earlier entry; its publication date is September 29, 2025.
  *Key concepts:* GPU memory hierarchy, warp tiling, Tensor Memory Accelerator (TMA), instruction-level parallelism, warp groups, tile scheduling

<!-- resource-id: gpu-cuda-kernels__breaking-pytorch-boundaries-fusing-rmsnorm-and-gdn-in-triton-for-qwen-3-5 -->
- **[Breaking PyTorch Boundaries: Fusing RMSNorm and GDN in Triton for Qwen 3.5](https://www.dcbaslani.xyz/blog/qwen_3.5/)** · `Blog` · dcbaslani.xyz · *2026-05-25*
  The author rebuilds Qwen 3.5's inference stack in PyTorch, profiles memory-bandwidth bottlenecks, and replaces key ops with hand-written Triton kernels — fusing RMSNorm and optimizing Gated Delta Network attention for a 5.2x speedup on a B200.
  *Key concepts:* kernel fusion (residual + RMSNorm), GDN linear attention, HBM/SRAM memory optimization, chunkwise processing & WY decomposition, Triton vs CUTLASS tradeoffs, systems vs kernel optimization

<!-- resource-id: gpu-cuda-kernels__fast-matrix-multiplication-on-cpu-a-worklog -->
- **[Fast Multidimensional Matrix Multiplication on CPU from Scratch](https://siboehm.com/articles/22/Fast-MMM-on-CPU)** · `Blog` · Simon Boehm · *2022-08-14*
  An iterative C++ matrix-multiplication worklog connecting algorithm structure to CPU hardware performance. It studies data reuse and single- versus multi-core execution; results are implementation and hardware specific.
  *Key concepts:* Matrix multiplication, CPU optimization, Memory locality, Multithreading, Benchmarking

<!-- resource-id: gpu-cuda-kernels__how-to-optimize-a-cuda-matmul-kernel-for-cublas-like-performance -->
- **[How to Optimize a CUDA Matmul Kernel for cuBLAS-like Performance: a Worklog](https://siboehm.com/articles/22/CUDA-MMM)** · `Blog` · Simon Boehm · *2022-12-31*
  A step-by-step CUDA SGEMM worklog progressing through coalesced access, shared-memory tiling, vectorization, autotuning, and warp tiling. Its comparison is against FP32 cuBLAS on a particular setup, not a claim of matching tensor-core performance.
  *Key concepts:* CUDA, Matrix multiplication, Memory coalescing, Shared memory, Warp tiling

<!-- resource-id: gpu-cuda-kernels__making-gemv-fast -->
- **[Making GEMV Fast](https://heyyanshuman.com/posts/making_gemv_fast)** · `Blog` · Anshuman Mishra · *2026-09-10*
  A CUDA matrix-vector multiplication worklog that begins with a naive kernel and derives its low arithmetic intensity. It uses a roofline argument to explain why memory traffic, rather than peak floating-point throughput, usually controls this workload's performance.
  *Key concepts:* GEMV, CUDA, Arithmetic intensity, Memory bandwidth, Roofline model

<!-- resource-id: gpu-cuda-kernels__tensor-core-mma-swizzle-layout -->
- **[Tensor Core MMA Swizzle Layout](https://yang-yifan.github.io/blogs/mma_swizzle/mma_swizzle.html)** · `Blog` · Yifan Yang · *—*
  Explains the shared-memory layouts required when feeding matrices to Tensor Core MMA instructions. Uses an Ampere example to connect matrix fragments, loading instructions, and swizzling, while discussing why layout details matter for specialized low-latency kernels.
  *Key concepts:* Tensor cores, Shared-memory swizzling, MMA, Matrix fragments, CUDA

<!-- resource-id: gpu-cuda-kernels__writing-fast-matmul-kernels-on-nvidia-b200 -->
- **[Writing Fast Matmul Kernels on NVIDIA B200](https://lukehuang33.github.io/blog/b200-matmul-kernels.html)** · `Blog` · Luke Huang · *—*
  Builds an educational sequence of BF16 matrix-multiplication kernels using CuTeDSL on Blackwell. The overview connects tiling, Tensor Core instructions, TMA transfers, tensor memory, and swizzled shared-memory layouts; its performance progression is specific to the measured matrix shapes and device.
  *Key concepts:* CuTeDSL, Blackwell, GEMM, TMA, Shared-memory swizzling

<!-- resource-id: gpu-cuda-kernels__optimizing-a-cuda-matmul-kernel-robert-zhang-s-worklog -->
- **[Optimizing a CUDA Matmul Kernel — Robert Zhang's worklog](https://robertzhang.me/blog/cuda-mmm)** · `Blog` · robertzhang.me · *—*
  An iterative SGEMM worklog emphasizing how data movement and the GPU memory hierarchy separate a naive kernel from an optimized implementation. Uses an A6000 comparison with cuBLAS as its concrete setting, not a portable speed guarantee.
  *Key concepts:* SGEMM, CUDA, Memory hierarchy, Kernel optimization, Performance profiling

<!-- resource-id: gpu-cuda-kernels__mixture-of-kittens -->
- **[Mixture-of-Kittens](https://github.com/cursor/mixture-of-kittens)** · `Repo` · Cursor · *—*
  A Blackwell/NVL72-oriented MoE training kernel that fuses computation and communication and exposes both low-level and functional APIs. The README covers BF16/MXFP8 forward and backward paths and configurable scheduling; reported speedups depend on workload, hardware, and the stated baselines.
  *Key concepts:* Mixture of experts, Megakernels, Communication overlap, Blackwell, MXFP8

<!-- resource-id: gpu-cuda-kernels__outperforming-cublas-on-nvfp4 -->
- **[Outperforming cuBLAS on NVFP4](https://cudaforfun.substack.com/p/outperforming-cublas-on-nvfp4)** · `Blog` · Pranjal Shankhdhar · *2026-08-15*
  A GB300 CUDA/PTX GEMM worklog covering block-scaled FP4, tensor-memory pipelines, overlapping accumulators, compiler hints, tail specialization, and L2-aware scheduling. The author reports a 4.7% advantage over cuBLASLt for an 8192-cubed case under a specified CUDA 13.1 protocol. Other measurement protocols produce different margins, and several tested shapes do not beat the baseline; this is a specialized result, not a universal library replacement.
  *Key concepts:* NVFP4, Blackwell, Tensor memory, L2-aware scheduling, GPU benchmarking

<!-- resource-id: gpu-cuda-kernels__we-bought-the-whole-gpu-so-we-re-damn-well-going-to-use-the-whole-gpu -->
- **[We Bought the Whole GPU, So We're Damn Well Going to Use the Whole GPU](https://hazyresearch.stanford.edu/blog/2025-09-28-tp-llama-main)** · `Blog` · Benjamin Spector, Jordan Juravsky, Stuart Sul, Dylan Lim, Owen Dugan, Simran Arora and Chris Ré / Hazy Research · *2025-09-28*
  Develops a throughput-oriented Llama-70B megakernel that overlaps arithmetic, memory movement, and inter-GPU communication. Connects warp specialization and pipelined instructions to a global work queue and interleaved operation scheduling. Integrated with Tokasaurus on H100s, the authors report about 22% more end-to-end throughput than their SGLang baseline over 65,536 ShareGPT prompts; scheduling benefits depend on batch size.
  *Key concepts:* Megakernels, Tensor parallelism, Warp specialization, Global work queue, Communication overlap

<!-- resource-id: gpu-cuda-kernels__outperforming-cublas-on-h100-a-worklog -->
- **[Outperforming cuBLAS on H100: a Worklog](https://cudaforfun.substack.com/p/outperforming-cublas-on-h100-a-worklog)** · `Blog` · Pranjal Shankhdhar · *2024-11-29*
  An incremental Hopper GEMM worklog combining WGMMA, TMA, producer/consumer warpgroups, persistent scheduling, multicast, and cache-aware tile ordering. Reports roughly 7% over cuBLAS for square 4096 BF16 matrices on H100 SXM with CUDA 12.6, not a general replacement across shapes. Useful for tracing optimization decisions and regressions; introductory hardware/ISA inaccuracies are corrected in the review note.
  *Key concepts:* Hopper, WGMMA, TMA, Warp specialization, Persistent GEMM, Hilbert scheduling

<!-- resource-id: gpu-cuda-kernels__advanced-matrix-multiplication-optimization-on-nvidia-gpus -->
- **[Advanced Matrix Multiplication Optimization on NVIDIA GPUs](https://salykova.github.io/gemm-gpu)** · `Blog` · Amanzhol Salykov · *2025-01-12*
  Explains FP32 SGEMM through block/warp/thread tiling, double buffering, conflict-aware shared-memory layouts, and coalesced output staging. Relates CUDA/PTX implementation choices to clock, cache, and power conditions when benchmarking on RTX 3090. Its measured kernel variants show why faster fixed-clock arithmetic need not produce the best unlocked-clock performance, and why asynchronous copies should be evaluated together with tile sizing.
  *Key concepts:* SGEMM, Double buffering, Shared-memory bank conflicts, Coalesced stores, Benchmark methodology


### Profiling & hardware
<!-- resource-id: gpu-cuda-kernels__profiling-in-pytorch-part-1-a-beginner-s-guide-to-torch-profiler -->
- **[Profiling in PyTorch (Part 1): A Beginner's Guide to torch.profiler](https://huggingface.co/blog/torch-profiler)** · `Blog` · Hugging Face · *2026-05-29*
  A beginner-friendly guide to `torch.profiler` using a simple matmul + add, teaching how to read profiler tables and traces, interpret CPU–GPU dispatch chains, and distinguish overhead-bound from compute-bound execution.
  *Key concepts:* overhead-bound vs compute-bound, profiler tables vs traces, GPU kernel dispatch chain (ATen), operator fusion (addmm), torch.compile overhead, kernel timing variance

<!-- resource-id: gpu-cuda-kernels__profiling-in-pytorch-part-2-from-nn-linear-to-a-fused-mlp -->
- **[Profiling in PyTorch (Part 2): From nn.Linear to a Fused MLP](https://huggingface.co/blog/torch-mlp-fusion)** · `Blog` · Hugging Face · *2026-06-11*
  Uses profiler-driven analysis to optimize an `nn.Linear` and a GeGLU MLP, comparing eager execution, `torch.compile`, and hand-tuned Triton kernels to show how fusion cuts memory round-trips.
  *Key concepts:* kernel fusion & epilogues, tensor strides & views, torch.compile pointwise fusion, cuBLAS GEMM kernel selection, generic vs specialized kernels, profiler-driven analysis

<!-- resource-id: gpu-cuda-kernels__chip-design-podcast -->
- **[Chip Design (podcast)](https://www.youtube.com/watch?v=oIk3R-sMX5o)** · `Video` · YouTube (Reiner Pope, "Chip Design from the Bottom Up") · *—* · ⚠️unverified
  A talk/podcast building up chip and accelerator design from the bottom up, connecting transistor- and circuit-level realities to the architecture of ML accelerators and their performance characteristics.
  *Key concepts:* chip design fundamentals, accelerator architecture, compute vs memory bandwidth, hardware/software co-design, ML accelerators

<!-- resource-id: gpu-cuda-kernels__gpu-profiling-for-ai-workloads-nsight-compute-nsight-systems-and-pytorch-profiler-production-guide-2026 -->
- **[GPU Profiling for AI Workloads: Nsight Compute, Nsight Systems, and PyTorch Profiler Production Guide (2026)](https://www.spheron.network/blog/gpu-profiling-ai-workloads-nsight-compute-pytorch-profiler-guide/)** · `Blog` · Unknown · *2026-07-31*
  Profiling with Pytorch
  *Key concepts:* —

<!-- resource-id: gpu-cuda-kernels__tiny-tpu-an-educational-accelerator -->
- **[Tiny TPU](https://tinytpu.com/)** · `Blog` · Xander Chin, Kenny Guo, Evan Lin & Surya Sure · *2025-08-17*
  An educational accelerator project that builds intuition for the hardware used in neural-network computation. It connects matrix operations and training concepts to a small implementation; it is not documentation for a production Google TPU.
  *Key concepts:* Accelerator architecture, Matrix multiplication, Hardware design, Backpropagation, Systolic arrays

<!-- resource-id: gpu-cuda-kernels__all-about-rooflines-an-explorable-explanation -->
- **[All About Rooflines — an explorable explanation](https://ezyang.github.io/interactive-parallelize-transformer/roofline.html)** · `Blog` · Edward Z. Yang / interactive adaptation · *—*
  An interactive explanation of performance bounds from compute throughput, memory traffic, and communication bandwidth. Distinguishes hardware peak rates from achieved throughput and separates on-device HBM movement from inter-device communication, helping ground optimization estimates in explicit assumptions.
  *Key concepts:* Roofline model, Arithmetic intensity, HBM bandwidth, Communication, Performance modeling

<!-- resource-id: gpu-cuda-kernels__nvidia-tensor-core-programmability-performance-precision -->
- **[NVIDIA Tensor Core Programmability, Performance & Precision](https://arxiv.org/abs/1803.04014)** · `Paper` · Stefano Markidis et al. / arXiv · *2018-03-11*
  An early empirical study of Volta Tensor Core programming through WMMA, CUTLASS, and cuBLAS. Examines performance and precision trade-offs of mixed-precision matrix multiplication; its V100-era measurements should not be treated as specifications for later GPU generations.
  *Key concepts:* Tensor cores, WMMA, Mixed precision, GEMM, Numerical accuracy

<!-- resource-id: gpu-cuda-kernels__nsight-python -->
- **[Nsight Python](https://github.com/NVIDIA/nsight-python)** · `Repo` · NVIDIA · *—*
  A Python interface built on NVIDIA's Nsight tools for kernel benchmarking and performance-metric visualization. The repository points to installation requirements and test dependencies, making it a starting point for programmable profiling rather than evidence that any particular kernel is optimized.
  *Key concepts:* GPU profiling, Nsight, Performance metrics, Benchmarking, Python tooling

<!-- resource-id: gpu-cuda-kernels__profiling-in-pytorch-part-3-attention-is-all-you-profile -->
- **[Profiling in PyTorch (Part 3): Attention is all you profile](https://huggingface.co/blog/torch-attention-profile)** · `Blog` · Aritra Roy Gosthipaty, Sergio Paniego, Sayak Paul and Rémi Ouazan Reboul / Hugging Face · *2026-07-10*
  Uses attention implementations to practice predicting profiler traces, then inspecting unexpected copies, launches, and precision-related work. The inspected A100 examples compare naive masking and selected SDPA backends, illustrating why a shorter Python expression need not mean less runtime work. Backend rankings and reported timings are workload-specific; the reusable lesson is to connect observations to an explicit hypothesis.
  *Key concepts:* Attention profiling, SDPA backends, Kernel fusion, Memory traffic, Profiler traces

<!-- resource-id: gpu-cuda-kernels__aot-autograd-joint-graphs-fusion-and-recomputation -->
- **[AOT Autograd: Joint Graphs, Fusion, and Recomputation](https://docs.pytorch.org/functorch/stable/notebooks/aot_autograd_optimizations.html)** · `Blog` · PyTorch / functorch documentation contributors · *—*
  Demonstrates ahead-of-time extraction of forward and backward graphs, then applies compiler fusion and a recomputation-aware partitioner. The examples show how reducing saved intermediates and fusing memory-bound pointwise operations can improve memory traffic and runtime together. This is a historical functorch tutorial, not a claim that its compiler APIs are the preferred current setup.
  *Key concepts:* AOT Autograd, Joint computation graphs, Operator fusion, Activation checkpointing, Min-cut partitioning

<!-- resource-id: gpu-cuda-kernels__making-deep-learning-go-brrrr-from-first-principles -->
- **[Making Deep Learning Go Brrrr From First Principles](https://horace.io/brrr_intro.html)** · `Blog` · Horace He · *2022*
  Classifies deep-learning performance limits into compute, memory traffic, and host/framework overhead. Uses operator fusion and workload-size experiments to explain why the right optimization depends on the bottleneck, then connects profiling gaps and launch costs to tracing and graph execution. Distinguishes useful arithmetic from time spent moving data; its PyTorch tooling examples belong to the article's historical context.
  *Key concepts:* Performance bottlenecks, Operator fusion, Arithmetic intensity, Launch overhead, GPU profiling

<!-- resource-id: gpu-cuda-kernels__jam-primer-on-gpus-and-kernel-optimization -->
- **[(Jam 1/3) A primer on GPUs and kernel optimization](https://www.nabo.dev/blogs/kernel-primer)** · `Blog` · Nabil Omi · *—*
  The author's introduction to GPU basics, profilers, distributed computation and kernel optimization, framed around building the Jam RL/inference system. Only the publisher metadata and author's repost were readable during this pass; detailed article claims remain to be reviewed.
  *Key concepts:* GPU architecture, Kernel optimization, Profiling, Distributed computation, RL infrastructure

### LinkedIn saves · Aug–Nov 2026
<!-- resource-id: linkedin-saved-7520452187609804800 -->
- **[Course: Efficient LLM Inference on GPUs](https://mlsys-plaksha-26.github.io/)** · `Course` · Pankaj Pansari / LinkedIn · *2026-10-26* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Pankaj Pansari. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7520430922538692608 -->
- **[Built a small LLM inference engine from scratch to figure out how vLLM works(atleast some part of it) tested it on my DGX Spark.](https://github.com/jaydeepraijada/tinyserve)** · `Repo` · Jaydeep Raijada / LinkedIn · *2026-10-26* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Jaydeep Raijada. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7519774290922217472 -->
- **[All about GPUs and AI Infrastructure](https://www.linkedin.com/feed/update/urn:li:activity:7519774290922217472/)** · `Blog` · Ankit Jodhani / LinkedIn · *2026-10-24* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Ankit Jodhani. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7519628526191505408 -->
- **[Muse Spark Open Kernel Challenge](https://openkernelchallenge.dev/)** · `Blog` · Anup Sharma / LinkedIn · *2026-10-24* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Anup Sharma. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7509943185033355264 -->
- **[How to learn kernel optimisation?](https://www.linkedin.com/feed/update/urn:li:activity:7509943185033355264/)** · `Blog` · Lewis Won / LinkedIn · *2026-09-27* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Lewis Won. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7518879475309170688 -->
- **[I wrote a deep dive into KAI Scheduler, NVIDIA's open-source Kubernetes scheduler for AI workloads.](https://blog.shubhamtatvamasi.com/kai-scheduler-deep-dive-how-nvidia-schedules-gpus-on-kubernetes)** · `Blog` · Shubham Tatvamasi / LinkedIn · *2026-10-22* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Shubham Tatvamasi. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7518923551945682944 -->
- **[The easiest way to understand a production inference gateway is through the lens of request routing and KV cache locality.](https://www.linkedin.com/feed/update/urn:li:activity:7518923551945682944/)** · `Blog` · Yuvraj Singh Bhadoria / LinkedIn · *2026-10-22* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Yuvraj Singh Bhadoria. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7518345159290531841 -->
- **[How to profile and optimise kernels with Nvidia Nsight Systems and Compute?](https://www.linkedin.com/feed/update/urn:li:activity:7518345159290531841/)** · `Blog` · Lewis Won / LinkedIn · *2026-10-20* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Lewis Won. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7516199919003570177 -->
- **[LLM Inference Optimization](https://jonasgeiping.github.io//teaching/llm-inference-seminar/)** · `Blog` · vidya pandey / LinkedIn · *2026-10-14* · ⚠️unverified
  Saved by the owner from a LinkedIn post by vidya pandey. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7517044162958118913 -->
- **[If you have 16,384 GPUs and one of them dies, how many stop working?](https://www.linkedin.com/feed/update/urn:li:activity:7517044162958118913/)** · `Blog` · Bhupesh K. / LinkedIn · *2026-10-17* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Bhupesh K.. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7508947757764673536 -->
- **[RoPE at Decode Time: Why a 10-Line CUDA Kernel Beats PyTorch by 12x, and What It Takes to Push It…](https://www.linkedin.com/feed/update/urn:li:activity:7508947757764673536/)** · `Blog` · Aditi Sikarwar / LinkedIn · *2026-09-24* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Aditi Sikarwar. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7506489880248647680 -->
- **[LLM Architecture Refresh (5): Mixture-of-Experts, and Why Sparsity Doesn’t Survive a Batch](https://bearbearyu1223.github.io/posts/llm-architectures-mixture-of-experts/)** · `Blog` · Han Yu / LinkedIn · *2026-09-17* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Han Yu. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7498020160545394688 -->
- **[I optimized LLM inference on a 2019 laptop CPU — no GPU, no cloud.](https://github.com/YuvrajSinghBhadoria2/llm-cpu-inference-optimization)** · `Repo` · Yuvraj Singh Bhadoria / LinkedIn · *2026-08-25* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Yuvraj Singh Bhadoria. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7495673734729560064 -->
- **[Excited to share the KDA: Kernel Design Agents that powers HAN Lab Kernel Mafia top ranking #1~3 kernels at Kernel ContestThanks to agents, everyone c](https://github.com/mit-han-lab/mlsys2026-flashinfer-contest)** · `Repo` · Ligeng Zhu / LinkedIn · *2026-08-19* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Ligeng Zhu. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7495723209527345152 -->
- **[Is your LLM inference stack hitting an HBM wall?](https://www.linkedin.com/feed/update/urn:li:activity:7495723209527345152/)** · `Blog` · Yuvraj Singh Bhadoria / LinkedIn · *2026-08-19* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Yuvraj Singh Bhadoria. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7494340404293632000 -->
- **[Your inference bill is not a model problem.](https://yuvrajsinghbhadoria2.github.io/day-1/)** · `Blog` · Yuvraj Singh Bhadoria / LinkedIn · *2026-08-15* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Yuvraj Singh Bhadoria. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7490466638719479809 -->
- **[Kernel Fusion in NVIDIA CUDA: Optimizing Memory Traffic and Launch Overhead | NVIDIA Technical Blog](https://developer.nvidia.com/blog/kernel-fusion-in-nvidia-cuda-optimizing-memory-traffic-and-launch-overhead/)** · `Blog` · PyTorch / LinkedIn · *2026-08-04* · ⚠️unverified
  Saved by the owner from a LinkedIn post by PyTorch. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7493339476451188736 -->
- **[A small CUTLASS lesson: sometimes the cleanest optimization is algebraic, not architectural.](https://www.linkedin.com/feed/update/urn:li:activity:7493339476451188736/)** · `Blog` · Emmanuel Alo / LinkedIn · *2026-08-12* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Emmanuel Alo. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7493290594488725504 -->
- **[NVIDIA researchers built a new transformer variant.](https://www.linkedin.com/feed/update/urn:li:activity:7493290594488725504/)** · `Blog` · Akshay Pachaar / LinkedIn · *2026-08-12* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Akshay Pachaar. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* GPU and kernels, LinkedIn saved post

<!-- resource-id: linkedin-saved-7489757631621025792 -->
- **[Jeff Dean & Gemini team QA at NeurIPS ‘25](https://gdymind.com/2025/03/28/vllm-P-D-disaggregation/)** · `Blog` · Huibing Dong / LinkedIn · *2026-08-02* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Huibing Dong. The post exposed 29 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* GPU and kernels, LinkedIn saved post

### X reposts

<!-- resource-id: x-repost-2130072231011344743 -->
- **[A primer on GPUs and kernel optimization](https://x.com/itsnamgyu/status/2130072231011344743)** · `Post` · @itsnamgyu on X · *2026-12-08*
  This reading recommendation points to the first part of a series on GPU execution and writing more efficient kernels.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2122775083156635735 -->
- **[CUDA for LLMs in print](https://x.com/elliotarledge/status/2122775083156635735)** · `Post` · @elliotarledge on X · *2026-11-18*
  Elliot Arledge announces the completed print edition of a GPU programming book previously released in draft form as CUDA for Deep Learning.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2113049248866722298 -->
- **[Making CUDA less overwhelming](https://x.com/goyal__pramod/status/2113049248866722298)** · `Post` · @goyal__pramod on X · *2026-10-22* · ⚠️unverified
  The author recommends a practical introduction for readers learning how CUDA programs run on a GPU.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2111897764812775900 -->
- **[Four free ways to start learning CUDA](https://x.com/techNmak/status/2111897764812775900)** · `Post` · @techNmak on X · *2026-10-19* · ⚠️unverified
  A learning list for GPU programming begins with NVIDIA’s modern CUDA C++ material and points readers toward additional practice.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2103923124903493746 -->
- **[Personal notes on GPUs and CUDA](https://x.com/elliotarledge/status/2103923124903493746)** · `Post` · @elliotarledge on X · *2026-09-27* · ⚠️unverified
  The quoted author collects lessons from studying GPU programming.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2103206432132800840 -->
- **[Basic facts about GPUs](https://x.com/goyal__pramod/status/2103206432132800840)** · `Post` · @goyal__pramod on X · *2026-09-25* · ⚠️unverified
  A recommended introduction to how graphics processors work and what performance optimization involves.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2099033517640609990 -->
- **[Understanding GPU utilization](https://x.com/techNmak/status/2099033517640609990)** · `Post` · @techNmak on X · *2026-09-13* · ⚠️unverified
  The author reflects on what utilization measurements do and do not reveal about a workload.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2098749036492706111 -->
- **[The Jalapeño inference accelerator](https://x.com/siliconcodesign/status/2098749036492706111)** · `Post` · @siliconcodesign on X · *2026-09-12* · ⚠️unverified
  A systems architecture overview of the proposed accelerator and its role in inference.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2098057360908685358 -->
- **[FlashAttention and the cost of memory traffic](https://x.com/techNmak/status/2098057360908685358)** · `Post` · @techNmak on X · *2026-09-10* · ⚠️unverified
  An example shows why counting arithmetic operations can miss the benefit of reducing memory transfers.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2097149853499588971 -->
- **[What is a GPU kernel?](https://x.com/liao_lucas/status/2097149853499588971)** · `Post` · @liao_lucas on X · *2026-09-08* · ⚠️unverified
  A guide for readers encountering kernel programming through inference engineering.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2081762065392541951 -->
- **[Comparing GPU capacity with GPT-2](https://x.com/waterloo_intern/status/2081762065392541951)** · `Post` · @waterloo_intern on X · *2026-07-27* · ⚠️unverified
  The author uses the size of the original GPT-2 as a scale for modern accelerator memory.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2095355561131020364 -->
- **[DeepSeek-V3 from roofline to reality](https://x.com/jino_rohit/status/2095355561131020364)** · `Post` · @jino_rohit on X · *2026-09-03* · ⚠️unverified
  A recommended series applies roofline analysis to the bottlenecks of DeepSeek-V3.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2088686659474759774 -->
- **[The H100 in Modal’s GPU glossary](https://x.com/kylejeong/status/2088686659474759774)** · `Post` · @kylejeong on X · *2026-08-16* · ⚠️unverified
  The glossary uses the H100 to introduce accelerator hardware and programming concepts.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2074912810803560497 -->
- **[Optimizing a QR kernel with Codex](https://x.com/dejavucoder/status/2074912810803560497)** · `Post` · @dejavucoder on X · *2026-07-09* · ⚠️unverified
  A GPU Mode competitor documents an automated search for faster implementations and compares the result with a baseline.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2086442755748970889 -->
- **[Experiments with automated kernel writing](https://x.com/maharshii/status/2086442755748970889)** · `Post` · @maharshii on X · *2026-08-09* · ⚠️unverified
  The author tests how much of the work of writing GPU kernels can be delegated to language models.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2086445823014150633 -->
- **[Why kernels are a useful test of coding models](https://x.com/maharshii/status/2086445823014150633)** · `Post` · @maharshii on X · *2026-08-09* · ⚠️unverified
  Outputs can be checked for correctness and timed, providing direct feedback on a generated implementation.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2084628146004140485 -->
- **[A GPU fundamentals playlist](https://x.com/vivekgalatage/status/2084628146004140485)** · `Post` · @vivekgalatage on X · *2026-08-04* · ⚠️unverified
  A collection of videos expands on an introductory explanation of GPU execution.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2084052024812069175 -->
- **[An unusually long PTX instruction](https://x.com/levidiamode/status/2084052024812069175)** · `Post` · @levidiamode on X · *2026-08-03* · ⚠️unverified
  A GPU programming diary uses an extreme instruction as a way to explore NVIDIA’s low-level language.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2083562354395287789 -->
- **[Modal’s illustrated GPU glossary](https://x.com/vivekgalatage/status/2083562354395287789)** · `Post` · @vivekgalatage on X · *2026-08-01* · ⚠️unverified
  A recommendation for a reference covering hardware and GPU programming vocabulary.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2082908642928402558 -->
- **[Prebuilt Python packages for GPU workloads](https://x.com/charliermarsh/status/2082908642928402558)** · `Post` · @charliermarsh on X · *2026-07-31* · ⚠️unverified
  Astral explains how publishing binary wheels can spare users from compiling GPU extensions locally.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2083099085213778022 -->
- **[Choosing the right abstraction for GPU kernels](https://x.com/maharshii/status/2083099085213778022)** · `Post` · @maharshii on X · *2026-07-31* · ⚠️unverified
  The author evaluates CuTeDSL as a way to express low-level work while retaining control of GPU execution.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2081229434779279788 -->
- **[Modular’s engineering handbook](https://x.com/junupark_/status/2081229434779279788)** · `Post` · @junupark_ on X · *2026-07-26* · ⚠️unverified
  The author points readers to Modular’s technical reference site.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2080691511499575537 -->
- **[Understanding tensor cores through video](https://x.com/MadanKhd/status/2080691511499575537)** · `Post` · @MadanKhd on X · *2026-07-24* · ⚠️unverified
  A recommendation for a visual introduction to the hardware used in matrix operations.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2080330599928099177 -->
- **[CUDA Graphs in three videos](https://x.com/mohitwt_/status/2080330599928099177)** · `Post` · @mohitwt_ on X · *2026-07-23* · ⚠️unverified
  A series explains how to record and replay GPU operations.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2078476129921384804 -->
- **[A hands-on guide to a first CUDA kernel](https://x.com/v0xium/status/2078476129921384804)** · `Post` · @v0xium on X · *2026-07-18* · ⚠️unverified
  The post recommends implementing each example as a way to learn how kernels work.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2077412145776496994 -->
- **[A starting point for AI kernels](https://x.com/TheAhmadOsman/status/2077412145776496994)** · `Post` · @TheAhmadOsman on X · *2026-07-15* · ⚠️unverified
  The author recommends an introductory resource for understanding kernels used in AI workloads.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2076394873054535898 -->
- **[Batched QR decomposition on GPUs](https://x.com/Michael_J_Lutz/status/2076394873054535898)** · `Post` · @Michael_J_Lutz on X · *2026-07-13* · ⚠️unverified
  A competition entry illustrates the optimization decisions behind a high-ranking QR kernel.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2076536322878238902 -->
- **[From Python to a torch.fx graph](https://x.com/jino_rohit/status/2076536322878238902)** · `Post` · @jino_rohit on X · *2026-07-13* · ⚠️unverified
  The series explores tracing Python operations into a representation that tools can inspect and transform.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2075863249996915106 -->
- **[How a GPU schedules work](https://x.com/mike64_t/status/2075863249996915106)** · `Post` · @mike64_t on X · *2026-07-11* · ⚠️unverified
  The recommended article examines the execution constraints that make some workloads much easier for hardware to run.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2074100161220051321 -->
- **[Directions in deep learning hardware](https://x.com/vivekgalatage/status/2074100161220051321)** · `Post` · @vivekgalatage on X · *2026-07-06* · ⚠️unverified
  Bill Dally’s Georgia Tech lecture considers how accelerator design responds to deep learning workloads.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2073984427571687583 -->
- **[A roadmap for learning CUDA](https://x.com/Ajith532542840/status/2073984427571687583)** · `Post` · @Ajith532542840 on X · *2026-07-06* · ⚠️unverified
  The author shares a sequence of exercises that build GPU programming skills through practice.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2073244967187927516 -->
- **[Understanding latency hiding on GPUs](https://x.com/vivekgalatage/status/2073244967187927516)** · `Post` · @vivekgalatage on X · *2026-07-04* · ⚠️unverified
  Vasily Volkov’s Berkeley report explores how parallel work can cover the cost of waiting for memory.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2072779312277950774 -->
- **[A study path for AI systems engineering](https://x.com/0x0SojalSec/status/2072779312277950774)** · `Post` · @0x0SojalSec on X · *2026-07-03* · ⚠️unverified
  The post assembles freely available material on GPU engineering and AI systems.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2072814573753975266 -->
- **[A model-generated megakernel submission](https://x.com/elliotarledge/status/2072814573753975266)** · `Post` · @elliotarledge on X · *2026-07-03* · ⚠️unverified
  The author reports a coding model’s performance on a kernel competition submission.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2072711084327284980 -->
- **[Implementing fast attention for TensorRT-LLM](https://x.com/h100envy/status/2072711084327284980)** · `Post` · @h100envy on X · *2026-07-02* · ⚠️unverified
  An engineer discusses the implementation choices behind production attention kernels.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2071247270423720193 -->
- **[Learning CUDA with LeetCUDA](https://x.com/Jolyne_AI/status/2071247270423720193)** · `Post` · @Jolyne_AI on X · *2026-06-28* · ⚠️unverified
  An open repository offers a sequence of GPU programming exercises from basic to advanced.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2057932592901755242 -->
- **[Cerebras wafer-scale hardware](https://x.com/elliotarledge/status/2057932592901755242)** · `Post` · @elliotarledge on X · *2026-05-23* · ⚠️unverified
  A co-founder compares the design of the wafer-scale engine with GPU systems.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2057857033659937220 -->
- **[How chips work from logic gates up](https://x.com/dwarkesh_sp/status/2057857033659937220)** · `Post` · @dwarkesh_sp on X · *2026-05-22* · ⚠️unverified
  Reiner Pope’s blackboard lecture connects basic digital circuits to GPUs, TPUs and FPGAs.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2052348407650668730 -->
- **[Matrix multiplication in CUDA](https://x.com/jino_rohit/status/2052348407650668730)** · `Post` · @jino_rohit on X · *2026-05-07* · ⚠️unverified
  A recommended tutorial focuses on the implementation of matrix multiplication on GPUs.
  *Key concepts:* GPU/CUDA

<!-- resource-id: x-repost-2042186384774148308 -->
- **[CUDA programming on H100s](https://x.com/_PrateekShukla_/status/2042186384774148308)** · `Post` · @_PrateekShukla_ on X · *2026-04-09* · ⚠️unverified
  A free ten-lesson course covers programming NVIDIA’s Hopper accelerators.
  *Key concepts:* GPU/CUDA

### LinkedIn saved posts

<!-- resource-id: linkedin-saved-7527774235935744001 -->
- **[Porting FlashAttention from Triton to CuTe DSL](https://www.linkedin.com/feed/update/urn:li:activity:7527774235935744001/)** · `Post` · LinkedIn Saved · Lewis Won · *—* · ⚠️unverified
  A direct port loses performance. The author restores optimizations one at a time, starting with a shared-memory layout that reduces bank conflicts.
  *Key concepts:* GPU/CUDA
