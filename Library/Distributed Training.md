# Distributed Training

[[Library|← Back to Library index]] · Related: [[GPU, CUDA & Kernels]] · [[Inference & Serving]] · [[Reinforcement Learning & Reasoning]]

Parallelism, collective communication, sharded data parallelism, and practical training across GPUs and nodes. The sections separate algorithmic memory strategies (DDP, ZeRO, FSDP) from model parallelism (TP, PP, CP, EP) and cluster-scale infrastructure so similar acronyms do not hide different system trade-offs.

**Suggested reading order:** Intro to parallelism → DDP and collectives → ZeRO paper → PyTorch FSDP2 → TP/PP/CP/EP cost models → EfficientML L20 ⭐ → production cluster case studies.

### Model parallelism: tensor, pipeline, context & experts
<!-- resource-id: efficient-inference-serving__pipeline-parallesim-tutorial -->
- **[Pipeline Parallesim TUTORIAL](https://ezyang.github.io/pipeline-parallelism-tutor/#level=first-steps)** · `Blog` · Unknown · *2026-08-23*
  Pipeline Parallesim TUTORIAL
  *Key concepts:* —

<!-- resource-id: efficient-inference-serving__building-a-distributed-training-framework-from-first-principles -->
- **[ Building a distributed training framework from first principles](https://www.youtube.com/watch?v=XoGvCBRnwLs)** · `Video` · Unknown · *2026-08-24* · ⭐ · 🔁
   Building a distributed training framework from first principles
  *Key concepts:* —

<!-- resource-id: distributed-parallel-training__configuring-megatron-lm-parallelism -->
- **[Configuring Megatron-LM Parallelism](https://apxml.com/courses/how-to-build-a-large-language-model/chapter-16-implementing-distributed-training-frameworks/configuring-megatron-lm)** · `Course` · ApX Machine Learning · *—*
  A tutorial on combining tensor, pipeline, and data parallelism in a distributed training configuration. It relates microbatching and pipeline bubbles to memory, communication, and hardware layout; example flags should be checked against the chosen Megatron-LM revision.
  *Key concepts:* Megatron-LM, Tensor parallelism, Pipeline parallelism, Data parallelism, Microbatching

<!-- resource-id: distributed-parallel-training__memory-a-hopper-case-study -->
- **[Memory: a Hopper case study](https://deepseek-v3.ezyang.com/studies/02-hopper-memory.html)** · `Blog` · Edward Z. Yang · *—*
  Builds a memory-accounting model for DeepSeek-V3 training on Hopper-class devices, separating parameters, gradients, optimizer state, and saved activations. The inspected sections show how sharding, expert parallelism, and pipeline schedules change per-device memory; estimates depend on explicit precision, checkpointing, and implementation assumptions.
  *Key concepts:* Training memory, Optimizer states, ZeRO, Expert parallelism, Pipeline parallelism

<!-- resource-id: distributed-parallel-training__moonep-expert-parallelism-with-dynamic-redundant-experts -->
- **[MoonEP: Expert Parallelism with Dynamic Redundant Experts](https://github.com/MoonshotAI/MoonEP)** · `Repo` · Yutian Chen, Cong Li, Yucheng Wang and Ming Wei / Moonshot AI · *—*
  Describes MoE communication that redistributes token work by planning temporary expert replicas, prefetching weights, and reducing their gradients back to home ranks. Direct expert-grouped writes and static per-rank buffers aim to reduce copies and routing-imbalance effects. Its H20, eight-rank comparisons are reported experiments, not a guarantee of universal speedups or freedom from memory exhaustion.
  *Key concepts:* Expert parallelism, Dynamic expert replication, Load balancing, Zero-copy communication, Gradient reduction


### Foundations: DDP, collectives & cost models
<!-- resource-id: distributed-parallel-training__introduction-to-parallelism-in-pytorch -->
- **[Introduction to parallelism in PyTorch](https://ggrigorev.me/posts/introduction-to-parallelism/)** · `Blog` · ggrigorev.me · *2025-10-31*
  A comprehensive walkthrough of scaling PyTorch training from DDP through ZeRO stages to tensor parallelism, with practical implementations focused on communication optimization and memory efficiency.
  *Key concepts:* DDP + all-reduce, ZeRO stages / FSDP, ring collectives, tensor parallelism (column/row sharding), communication overlapping, gradient accumulation

<!-- resource-id: distributed-parallel-training__everything-you-need-to-know-about-pytorch-distributed-data-parallel-ddp -->
- **[Everything you need to know about PyTorch Distributed Data Parallel (DDP)](https://jino-rohit.github.io/blogs/10_ddp.html)** · `Blog` · jino-rohit.github.io · *2026-05-30*
  Explains PyTorch DDP for multi-GPU training: replicating the model per GPU, processing different batches, and synchronizing gradients via ring all-reduce, contrasted against the older DataParallel module.
  *Key concepts:* data parallelism, all-reduce, ring all-reduce, rank / world size, NCCL backend, torchrun

<!-- resource-id: distributed-parallel-training__collective-communication-for-multiple-gpus -->
- **[Collective Communication for Multiple GPUs](https://jino-rohit.github.io/blogs/11_collective_communication.html)** · `Blog` · jino-rohit.github.io · *2026-06-12*
  Explores the collective communication primitives behind multi-GPU coordination, modeling communication cost as α + nβ and comparing MST (latency-optimized) versus Ring (bandwidth-optimized) algorithms.
  *Key concepts:* communication cost model (α + nβ), minimum spanning tree, ring algorithm, allreduce, allgather / tensor parallelism, bandwidth-bound workloads

<!-- resource-id: distributed-parallel-training__visualizing-parallelism-in-transformer -->
- **[Visualizing Parallelism in Transformer](https://ailzhang.github.io/posts/distributed-compute-in-transformer/)** · `Blog` · ailzhang.github.io · *2026-01-19*
  Uses visual diagrams to demystify the "alphabet soup" of DP/TP/SP/CP/EP, showing how compute and communication interact across Transformer components like attention, MLPs, and mixture-of-experts.
  *Key concepts:* local tensor shapes, sequence/context parallelism, tensor parallelism (column/row + reduce-scatter), expert parallelism + all-to-all, vocabulary parallelism, compute-communication interplay

<!-- resource-id: distributed-parallel-training__tensor-parallelism-in-transformers-5-minutes-to-understand -->
- **[Tensor Parallelism in Transformers: 5 Minutes to Understand](https://huggingface.co/blog/qgallouedec/tp)** · `Blog` · Quentin Gallouédec / Hugging Face · *2025-12-04*
  Explains column- and row-parallel matrix multiplication and applies the pattern to attention projections and feed-forward layers. The illustrated head-wise layout shows where local work ends and all-reduce communication is needed; its layout constraints are not universal limits on every TP design.
  *Key concepts:* Tensor parallelism, Matrix sharding, All-reduce, Attention, Distributed training

<!-- resource-id: distributed-parallel-training__how-to-parallelize-a-transformer-for-training -->
- **[How to Parallelize a Transformer for Training](https://jax-ml.github.io/scaling-book/training)** · `Book` · Jacob Austin et al. / How To Scale Your Model · *2025-02-04*
  Derives communication costs for data parallelism, FSDP, tensor parallelism, and pipeline parallelism in dense-Transformer training. It explains when inter-chip communication becomes the bottleneck and explicitly leaves expert parallelism outside this chapter's main analysis.
  *Key concepts:* Distributed training, FSDP, Tensor parallelism, Pipeline parallelism, Communication overlap

<!-- resource-id: distributed-parallel-training__megatron-lm-training-multi-billion-parameter-language-models-using-model-parallelism -->
- **[Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism](https://arxiv.org/abs/1909.08053)** · `Paper` · Mohammad Shoeybi, Mostofa Patwary et al. / NVIDIA · *2019-09-17*
  Presents an intra-layer model-parallel approach for training large Transformers with a small set of communication operations in PyTorch. The abstract distinguishes this tensor-level partitioning from complementary pipeline parallelism and reports scaling for an 8.3B model; historical benchmark results should not be read as current hardware guidance.
  *Key concepts:* Tensor parallelism, Megatron-LM, Distributed training, Communication collectives, Layer normalization

<!-- resource-id: distributed-parallel-training__every-microsecond-matters-achieving-near-speed-of-light-latency-in-gpu-collectives -->
- **[Every Microsecond Matters: Achieving Near Speed-of-Light Latency in GPU Collectives](https://arxiv.org/abs/2607.16100)** · `Paper` · Siyuan Shen, Anton Korzh, John Bachan et al. / arXiv · *2026-07-17*
  Studies collective latency inside scale-up GPU networks, where many small communication steps can limit token generation. The abstract describes barrier-free synchronization, symmetric memory, and multicast exposed through NCCL device-side interfaces. Reported lower-bound proximity and application gains apply to the evaluated collectives and systems, not arbitrary networks or message sizes.
  *Key concepts:* GPU collectives, Communication latency, Symmetric memory, Multicast, NCCL device APIs

<!-- resource-id: distributed-parallel-training__from-memory-to-photonics-solving-the-next-bottleneck-in-ai-scaling -->
- **[From Memory to Photonics: Solving the Next Bottleneck in AI Scaling](https://winterrykim.github.io/blog/2026/from-memory-to-photonics-ai-scaling)** · `Blog` · Terry (Taehan) Kim with Junho Park · *2026-06-25*
  Connects on-device memory traffic to communication limits across accelerators and racks. Explains optical I/O, co-packaged optics, wavelength multiplexing, and the system tradeoffs around link energy, package bandwidth density, heat, and repair. Introduces photonic inverse design and the authors' work on learned starting shapes, sensitivity, and fabrication-friendly simplification without equating promising components with a solved cluster-scale bottleneck.
  *Key concepts:* Optical interconnects, Co-packaged optics, Wavelength multiplexing, Inverse design, Energy per bit


### FSDP, ZeRO & sharded data parallelism
ZeRO and FSDP reduce per-device memory by partitioning model states instead of replicating everything as DDP does. Read the ZeRO paper for the staged memory model, then FSDP2 for the current PyTorch implementation model; only then compare framework wrappers and production case studies.

<!-- resource-id: distributed-parallel-training__data-parallelism-and-zero-ai-next-labs -->
- **[Data Parallelism and ZeRO](https://labs.ainextstudio.com/learn/5d-parallelism-data)** · `Blog` · Jaydeep Raijada / AI Next Labs · *2026-10-18*
  An interactive walkthrough from replicated data parallelism and ring all-reduce to communication overlap and ZeRO stages 1–3. It is especially useful for connecting the per-rank memory accounting to FSDP-style sharding, batch-size choices, and communication cost; treat the worked configurations as teaching models and recheck framework-specific behavior against the version you run.
  *Key concepts:* Data parallelism, Ring all-reduce, Communication overlap, ZeRO stages, FSDP, Memory accounting

<!-- resource-id: distributed-parallel-training__zero-memory-optimizations-toward-training-trillion-parameter-models -->
- **[ZeRO: Memory Optimizations Toward Training Trillion Parameter Models](https://arxiv.org/abs/1910.02054)** · `Paper` · Samyam Rajbhandari, Jeff Rasley, Olatunji Ruwase and Yuxiong He / Microsoft · *2019-10-04* · ⭐
  Introduces Zero Redundancy Optimizer and its three progressive partitioning stages: optimizer states, gradients, then parameters. The paper is the conceptual anchor for understanding how memory savings trade against communication; its scale and throughput results reflect the evaluated hardware and implementation rather than current universal performance.
  *Key concepts:* ZeRO stages 1–3, optimizer-state sharding, gradient sharding, parameter sharding, memory redundancy, communication volume

<!-- resource-id: distributed-parallel-training__getting-started-with-fsdp2 -->
- **[Getting Started with Fully Sharded Data Parallel (FSDP2)](https://docs.pytorch.org/tutorials/intermediate/FSDP_tutorial.html)** · `Blog` · PyTorch · *—* · ⭐
  Official hands-on introduction to PyTorch's composable `fully_shard` API. FSDP2 represents sharded parameters as per-parameter DTensors and schedules all-gather and reduce-scatter around forward and backward computation, making it the best implementation companion to the ZeRO memory model.
  *Key concepts:* FSDP2, DTensor, fully_shard, all-gather, reduce-scatter, mixed precision, device mesh

<!-- resource-id: distributed-parallel-training__inside-fsdp-with-pytorch-and-ray-scaling-with-fully-sharded-data-parallel -->
- **[Inside FSDP with PyTorch and Ray: Scaling with Fully Sharded Data Parallel](https://debnsuma.github.io/my-blog/posts/fsdp-ray-train/)** · `Blog` · debnsuma.github.io · *2026-02-06*
  An in-depth, visual explanation of Fully Sharded Data Parallel implemented with Ray Train and PyTorch, grounded in a real project fine-tuning a 1.7B-parameter Qwen3-TTS model for voice cloning.
  *Key concepts:* FSDP sharding strategy, phase-based training workflow, per-GPU memory optimization vs DDP, FSDP2, DeepSpeed comparison, Ray Train orchestration

### Lectures & guided learning
<!-- resource-id: distributed-parallel-training__efficientml-ai-lecture-20-distributed-training-part-2-mit-6-5940 -->
- **[EfficientML.ai Lecture 20 — Distributed Training Part 2 (MIT 6.5940)](https://www.youtube.com/watch?v=jb91nEH2g_0)** · `Video` · YouTube (MIT HAN Lab) · *2024* · ⭐ · ⚠️unverified
  Part 2 of MIT 6.5940's distributed training material (Fall 2024), covering advanced parallelism strategies and communication optimization for training large models across many GPUs.
  *Key concepts:* pipeline parallelism, tensor parallelism, ZeRO / sharded data parallel, gradient/communication compression, bandwidth vs latency, hybrid parallelism

<!-- resource-id: distributed-parallel-training__stanford-cs231n-lecture-11-large-scale-distributed-training -->
- **[Stanford CS231N Lecture 11: Large Scale Distributed Training](https://www.youtube.com/watch?v=9MvD-XsowsE)** · `Video` · YouTube (Stanford) · *—* · ⚠️unverified
  Stanford CS231N lecture introducing large-scale distributed training of deep networks, covering how data and model parallelism scale training across clusters of accelerators.
  *Key concepts:* data parallelism, model parallelism, synchronous vs asynchronous SGD, all-reduce gradient sync, scaling efficiency, GPU clusters

<!-- resource-id: distributed-parallel-training__mit-6-s191-secrets-of-massively-parallel-training -->
- **[MIT 6.S191: Secrets of Massively Parallel Training](https://www.youtube.com/watch?v=UZZD9d9YqnQ)** · `Video` · YouTube (MIT 6.S191) · *—* · ⚠️unverified
  An MIT 6.S191 guest/industry lecture on the practical secrets of training models at massive scale, addressing parallelism strategies and the systems engineering needed to keep thousands of GPUs busy.
  *Key concepts:* massively parallel training, data/tensor/pipeline parallelism, collective communication, memory sharding, scaling laws, hardware utilization

<!-- resource-id: distributed-parallel-training__training-and-deploying-large-scale-models-course -->
- **[Training and Deploying Large-Scale Models (course)](https://training-large-models-course.github.io/)** · `Course` · MVA · *—*
  An MVA course (2025–2026, 2nd semester) teaching the foundations of training modern LLMs on distributed systems, bridging engineering practice and theory across multi-GPU training, optimization, and serving.
  *Key concepts:* distributed training across GPUs/nodes/clusters, pipeline parallelism, communication-efficient optimization, post-training / fine-tuning, large-scale inference & serving, agentic AI deployment

### Multi-node performance & training speedups
<!-- resource-id: distributed-parallel-training__multi-node-training-painful-lessons-viblo-vietnamese -->
- **[Multi-node training: painful lessons (Viblo, Vietnamese)](https://viblo.asia/p/trai-nghiem-met-moi-khi-thu-training-mo-hinh-tren-nhieu-node-multi-node-training-Do754LAe5M6)** · `Blog` · Viblo · *2022-08-05*
  A field report on implementing distributed GPU training across multiple machines with Horovod, documenting network configuration, container orchestration, and how much network speed dominates multi-node performance.
  *Key concepts:* data parallelization, ring allreduce, Horovod (MPI/NCCL), network interface configuration, Docker + passwordless SSH, DistributedOptimizer

<!-- resource-id: distributed-parallel-training__how-to-make-llm-training-faster-with-unsloth-and-nvidia -->
- **[How to Make LLM Training Faster with Unsloth and NVIDIA](https://unsloth.ai/blog/nvidia-collab)** · `Blog` · Unsloth · *2026-05-06*
  Details an Unsloth–NVIDIA collaboration delivering ~25% faster LLM training with no accuracy loss, on top of Unsloth's existing 2–5x speedups, via three targeted pipeline optimizations.
  *Key concepts:* packed-sequence metadata caching, double-buffered activation checkpointing, MoE routing optimization, memory-computation pipeline overlap, dynamic query reduction, GPU-CPU sync elimination

<!-- resource-id: distributed-parallel-training__deepseek-v3-from-roofline-to-reality -->
- **[DeepSeek-V3: from roofline to reality](https://deepseek-v3.ezyang.com/index.html)** · `Blog` · Edward Z. Yang · *—*
  A series landing page outlining how to refine a simple DeepSeek-V3 roofline model into more realistic training-performance predictions. It frames hardware limits, correction factors, and profiling as a worked methodology for understanding MoE training trade-offs.
  *Key concepts:* Roofline model, MoE, Training performance, GPU profiling, Parallelism

<!-- resource-id: distributed-parallel-training__shipping-a-trillion-parameters-with-a-hub-bucket-delta-weight-sync-in-trl -->
- **[Shipping a Trillion Parameters With a Hub Bucket: Delta Weight Sync in TRL](https://huggingface.co/blog/delta-weight-sync)** · `Blog` · Amine Dirhoussi, Quentin Gallouédec, Kashif Rasul, Lewis Tunstall, Edward Beeching, Albert Villanova del Moral, Leandro von Werra and Sergio Paniego / Hugging Face · *2026-05-27*
  An experimental TRL design transfers exact changes between BF16 model snapshots through object storage, with periodic full anchors for recovery. Uploads overlap rollout generation; inference pauses to fetch and apply the update. The small-model Wordle demonstration reports much smaller payloads, while CPU snapshots, anchor overhead, and unmeasured multi-node behavior remain limitations. Useful for understanding asynchronous RL weight synchronization, not as a proven trillion-parameter deployment recipe.
  *Key concepts:* Async RL, Delta weight synchronization, BF16, Object storage, TRL, vLLM


### Cluster infrastructure & operations
<!-- resource-id: distributed-parallel-training__connecting-100k-gpus-meta-sigcomm-2025 -->
- **[Connecting 100k+ GPUs — Meta Sponsor Talk at SIGCOMM '25](https://www.youtube.com/watch?v=pTu3AdfppyY)** · `Video` · James Hongyi Zeng / Meta / ACM SIGCOMM · *2025-09-12*
  A compact systems talk on the networking and operational problems that appear when AI training fabrics span more than 100,000 GPUs. Use it after the collective-communication foundations to connect topology, congestion, reliability, and workload patterns to a production-scale RoCE fabric; it is a sponsor talk rather than a peer-reviewed paper.
  *Key concepts:* AI cluster networking, RoCE, collective communication, congestion control, fault tolerance, 100K-GPU clusters

<!-- resource-id: distributed-parallel-training__byterobust-training-infrastructure -->
- **[Robust LLM Training Infrastructure at ByteDance (ByteRobust)](https://arxiv.org/abs/2509.16293)** · `Paper` · Borui Wan et al. / arXiv · *2025-09-19*
  Describes fault detection, recovery, and GPU-cluster management for long-running LLM training. The repost's 97% effective training-time figure is a reported deployment result, not a guarantee for other clusters; the paper is useful for understanding why fault tolerance is part of model-training efficiency.
  *Key concepts:* fault tolerance, effective training time, failure recovery, large GPU clusters

<!-- resource-id: distributed-parallel-training__inside-an-ai-factory-power-cooling-gpus -->
- **[Inside an AI Factory – Power, Cooling, and GPUs Explained](https://www.youtube.com/watch?v=QKNsHZatiWU)** · `Course` · freeCodeCamp.org / Kian Katanforoosh · *—*
  An approximately eight-hour, 16-chapter course promoted by its instructor as a systems tour from power and 800V DC racks to cooling, networking, and GPU-cloud economics. The publisher title and instructor were checked; individual chapters were not watched in this review.
  *Key concepts:* AI data centers, Power delivery, Liquid cooling, Networking, GPU economics

<!-- resource-id: thinking-machines-lab__thinking-machines-lab-and-nvidia-announce-long-term-gigawatt-scale-strategic-partnership -->
- **[Thinking Machines Lab and NVIDIA Announce Long-Term Gigawatt-Scale Strategic Partnership](https://thinkingmachines.ai/news/nvidia-partnership/)** · `News` · Thinking Machines · *2026-03-10*
  A multi-year partnership to deploy at least one gigawatt of NVIDIA Vera Rubin systems for frontier model training, paired with a significant NVIDIA investment, aimed at delivering customizable and open AI to enterprises and researchers.
  *Key concepts:* gigawatt-scale infrastructure, frontier model training, NVIDIA Vera Rubin platform, customizable/open AI, strategic capital investment

<!-- resource-id: distributed-parallel-training__impactful-scheduling-for-gpu-clusters -->
- **[Impactful scheduling for GPU clusters](https://allenai.org/blog/impactful-scheduling)** · `Blog` · Jeremy Tryba / Ai2 · *2026-10-09*
  Explains Ai2's move from job priorities to GPU-time budgets, hierarchical fair sharing, and a preemption contract. Separates availability, occupancy, research impact, and hardware utilization so cluster allocation is not confused with kernel efficiency.
  *Key concepts:* GPU scheduling, Fair-share allocation, Preemption, Distributed training, Cluster utilization

<!-- resource-id: distributed-parallel-training__meta-s-ai-storage-blueprint-at-scale -->
- **[Meta's AI Storage Blueprint at Scale](https://engineering.fb.com/2026/07/01/data-infrastructure/metas-ai-storage-blueprint-at-scale)** · `Blog` · Sidharth Bajaj and Venkatraghavan Srinivasan / Meta · *2026-07-01*
  Explains how storage throughput and tail latency affect both GPU utilization and research iteration speed. Describes Meta's layered storage architecture and the shift toward shared BLOB interfaces, showing how a slow data-loading path can stall synchronized training workers.
  *Key concepts:* Training storage, Data loading, Tail latency, GPU utilization, Distributed systems

### LinkedIn saves · Aug–Nov 2026
<!-- resource-id: linkedin-saved-7522302801239183362 -->
- **[At the infrastructure layer, GPU cluster orchestration handles multiple concurrent operations, including.](https://www.linkedin.com/feed/update/urn:li:activity:7522302801239183362/)** · `Blog` · Manny Vergara / LinkedIn · *2026-10-31* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Manny Vergara. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Distributed training, LinkedIn saved post

<!-- resource-id: linkedin-saved-7520707735240286208 -->
- **[What is tensor parallelism?](https://maven.com/rajat-dandekar/vllm-sglang-engineering)** · `Blog` · Vizuara Technologies Private Limited / LinkedIn · *2026-10-27* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Vizuara Technologies Private Limited. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Distributed training, LinkedIn saved post

<!-- resource-id: linkedin-saved-7519820144114700288 -->
- **[Distributed Parallel Training: PyTorch Multi-GPU Setup in Kaggle T4x2](https://learnopencv.com/distributed-parallel-training-pytorch-multi-gpu-setup/)** · `Blog` · vidya pandey / LinkedIn · *2026-10-24* · ⚠️unverified
  Saved by the owner from a LinkedIn post by vidya pandey. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Distributed training, LinkedIn saved post

<!-- resource-id: linkedin-saved-7518399621568585728 -->
- **[CUDA Kernel Fusion: RMSNorm + SwiGLU-Style Gating | Ritesh Yadav](https://riteshyadav.xyz/notes/device-software/fused-rmsnorm-swiglu)** · `Blog` · Ritesh Yadav / LinkedIn · *2026-10-20* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Ritesh Yadav. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Distributed training, LinkedIn saved post

<!-- resource-id: linkedin-saved-7506313427368206337 -->
- **[🥇 Become world-class at understanding GPUs as an AI engineer with these 6 articles 1.](https://www.intoai.pub/p/gpu-concepts-for-ai-engineers)** · `Blog` · Dr. Ashish Bamania / LinkedIn · *2026-09-17* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Dr. Ashish Bamania. The post exposed 6 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Distributed training, LinkedIn saved post

<!-- resource-id: linkedin-saved-7498987393815949312 -->
- **[DeepSpeed Course](https://yiqiao-yin.github.io/deepspeed-course/)** · `Course` · Yiqiao Yin / LinkedIn · *2026-08-28* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Yiqiao Yin. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Distributed training, LinkedIn saved post

<!-- resource-id: linkedin-saved-7493762657959698432 -->
- **[Using 𝗺𝘂𝗹𝘁𝗶𝗽𝗹𝗲 𝗚𝗣𝗨𝘀 to 𝘁𝗿𝗮𝗶𝗻 𝗺𝗼𝗱𝗲𝗹𝘀 or 𝘀𝗲𝗿𝘃𝗲 𝗽𝗿𝗼𝗱𝘂𝗰𝘁𝗶𝗼𝗻 𝘄𝗼𝗿𝗸𝗹𝗼𝗮𝗱𝘀 is expensive.](https://www.linkedin.com/feed/update/urn:li:activity:7493762657959698432/)** · `Blog` · Suphan Fayong / LinkedIn · *2026-08-13* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Suphan Fayong. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Distributed training, LinkedIn saved post

<!-- resource-id: linkedin-saved-7492284284482002944 -->
- **[AI Performance Engineering: From GPU Kernels to LLM Inference](https://www.amazon.com/dp/B0H4X6QWR1?lv=shuf&bestFormat=true&social_share=cm_sw_r_ffobk_cp_ud_dp_KY3HMTANZRM7X98P6TAY&channelId=704&ref_=cm_sw_r_ffobk_cp_ud_dp_KY3HMTANZRM7X98P6TAY&plpRedirect=mhFallback)** · `Blog` · Srinivasa Rao Bittla / LinkedIn · *2026-08-09* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Srinivasa Rao Bittla. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Distributed training, LinkedIn saved post

### X reposts

<!-- resource-id: x-repost-2130027197356511616 -->
- **[Choosing a parallelism plan for Kimi K3](https://x.com/anijain2305/status/2130027197356511616)** · `Post` · @anijain2305 on X · *2026-12-08*
  The TorchTitan team filters out configurations that cannot fit in memory, accounts for activation storage and estimates time per step. The analysis includes slowdowns from communication competing with computation.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2130185633411006794 -->
- **[A TorchTitan systems reading recommendation](https://x.com/jino_rohit/status/2130185633411006794)** · `Post` · @jino_rohit on X · *2026-12-08* · ⚠️unverified
  The author recommends a technical article from the TorchTitan team. The short post leaves the specific technique to the linked discussion.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2126714970557821292 -->
- **[What teams learn between large training runs](https://x.com/zhang_benita/status/2126714970557821292)** · `Post` · @zhang_benita on X · *2026-11-28*
  Yikang Shen discusses how teams learn to improve convergence, reliability and data quality. The interview explains why the experience of earlier runs matters as clusters grow.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2127484755746902284 -->
- **[Distributed ML Systems from the hardware up](https://x.com/yangzhouy/status/2127484755746902284)** · `Post` · @yangzhouy on X · *2026-12-01*
  Yang Zhou’s course connects accelerator memory and interconnects to collectives, parallel training and kernel fusion. The final lessons compare the design choices behind different accelerators.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2118975791702675608 -->
- **[Weekly readings on MoE training and agent tooling](https://x.com/ariG23498/status/2118975791702675608)** · `Post` · @ariG23498 on X · *2026-11-07*
  A roundup connects the Hugging Face MoE training handbook with work on training adapters across different agent harnesses.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2118412817116369254 -->
- **[The MoE Training Handbook](https://x.com/Nouamanetazi/status/2118412817116369254)** · `Post` · @Nouamanetazi on X · *2026-11-06*
  The authors organize their mixture-of-experts training experience into a guide covering performance profiling, optimization and large cluster runs.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2111327145784213716 -->
- **[Distributed systems and data structures at MIT](https://x.com/vivekgalatage/status/2111327145784213716)** · `Post` · @vivekgalatage on X · *2026-10-17* · ⚠️unverified
  A discussion of the Google File System leads to two MIT courses on distributed systems and advanced data structures.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2107356700965793815 -->
- **[Scaling pretraining to 768 B200 GPUs](https://x.com/hmdolatabadi/status/2107356700965793815)** · `Post` · @hmdolatabadi on X · *2026-10-06* · ⚠️unverified
  The post highlights profiling plots that explain how a large training run was scaled.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2100283184164274369 -->
- **[Scheduling a shared GPU pool](https://x.com/RedHat_AI/status/2100283184164274369)** · `Post` · @RedHat_AI on X · *2026-09-17* · ⚠️unverified
  A discussion of how different arrival patterns affect multiple teams competing for accelerator capacity.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2095542345324249197 -->
- **[MIT’s distributed systems course](https://x.com/MIT_CSAIL/status/2095542345324249197)** · `Post` · @MIT_CSAIL on X · *2026-09-03* · ⚠️unverified
  A free course on building reliable systems that run across multiple machines.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2092810962474500150 -->
- **[NVIDIA AI infrastructure and operations course](https://x.com/DanKornas/status/2092810962474500150)** · `Post` · @DanKornas on X · *2026-08-27* · ⚠️unverified
  An exam preparation course covers the systems and operations behind accelerator deployments.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2090918065634684997 -->
- **[Following the open Marin 535B training run](https://x.com/percyliang/status/2090918065634684997)** · `Post` · @percyliang on X · *2026-08-22* · ⚠️unverified
  The release points readers to the artifacts and decisions behind an ongoing training run.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2077075070233846125 -->
- **[Collective communication in TPU and GPU clusters](https://x.com/gordic_aleksa/status/2077075070233846125)** · `Post` · @gordic_aleksa on X · *2026-07-14* · ⚠️unverified
  A technical post examines how devices exchange data during distributed computation.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2076337674122629351 -->
- **[Training reasoning models over the internet](https://x.com/h100envy/status/2076337674122629351)** · `Post` · @h100envy on X · *2026-07-12* · ⚠️unverified
  Prime Intellect engineers discuss coordinating model training across geographically separated machines.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2069358241692398047 -->
- **[A systems reading recommendation](https://x.com/neural_avb/status/2069358241692398047)** · `Post` · @neural_avb on X · *2026-06-23* · ⚠️unverified
  The author recommends the attached material to infrastructure engineers.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2064536708180562003 -->
- **[Distributed training, part one](https://x.com/ickma2311/status/2064536708180562003)** · `Post` · @ickma2311 on X · *2026-06-10* · ⚠️unverified
  Lecture 19 of Efficient AI introduces how to spread the work of training across devices.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2061822062273183846 -->
- **[Distributed training fundamentals](https://x.com/nrehiew_/status/2061822062273183846)** · `Post` · @nrehiew_ on X · *2026-06-02* · ⚠️unverified
  A recorded talk introduces the basic ideas behind training across machines.
  *Key concepts:* Distributed

<!-- resource-id: x-repost-2049551656816439604 -->
- **[Reasoning about model training and serving costs](https://x.com/dwarkesh_sp/status/2049551656816439604)** · `Post` · @dwarkesh_sp on X · *2026-04-30* · ⚠️unverified
  Reiner Pope uses blackboard calculations to infer how large training and inference systems work.
  *Key concepts:* Distributed
