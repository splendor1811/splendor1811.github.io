# LLM Architecture & Scaling

[[Library|← Back to Library index]] · Related: [[Foundations & Math]] · [[Post-Training & Alignment]] · [[Inference & Serving]]

Model architecture, attention mechanisms, scaling laws, and end-to-end pre-training recipes. Explore how design choices and compute budgets shape model capability.

### Architecture deep dives
<!-- resource-id: llm-architecture-scaling-laws__from-tokens-to-bytes-part-1-scaling-hierarchical-networks -->
- **[From Tokens to Bytes I: Scaling Hierarchical Networks](https://www.cartesia.ai/blog/from-tokens-to-bytes-part-1)** · `Blog` · Cartesia · *2026-10-28*
  Introduces H-Nets, a byte-level architecture that learns dynamic hierarchical chunking instead of relying on a fixed tokenizer. The article explains how local byte representations are compressed into coarser learned segments and reports efficiency and quality gains under Cartesia's comparisons; those numbers should be read as author-reported results, not a universal replacement for tokenization.
  *Key concepts:* Byte-level models, Hierarchical networks, Dynamic chunking, Tokenization, Sequence modeling, H-Nets

<!-- resource-id: llm-architecture-scaling-laws__infiloop-loop-native-attention-residuals -->
- **[InfiLoop: Scaling Test-Time Iterations with Loop-Native Attention Residuals](https://arxiv.org/abs/2610.11570)** · `Paper` · Pengxiang Li et al. / arXiv · *2026-10-08*
  Introduces a learned residual over prior loop outputs to reduce latent overthinking in recursive Transformers. The reported 97.9% Sudoku-Extreme result combines multiple depth settings rather than one fixed-depth pass; keep that evaluation protocol in mind when comparing with other recurrent reasoners.
  *Key concepts:* looped Transformer, latent overthinking, test-time iteration, residual memory, evaluation protocol

<!-- resource-id: llm-architecture-scaling-laws__recent-developments-in-llm-architectures-kv-sharing-mhc-and-compressed-attention -->
- **[Recent Developments in LLM Architectures: KV Sharing, mHC, and Compressed Attention](https://magazine.sebastianraschka.com/p/recent-developments-in-llm-architectures)** · `Blog` · Sebastian Raschka (Ahead of AI) · *2026-05-16*
  Surveys architectural moves in recent open-weight models (Gemma 4, ZAYA1-8B, Laguna XS.2, DeepSeek V4) aimed at cutting long-context inference cost without sacrificing quality.
  *Key concepts:* cross-layer KV sharing, per-layer embeddings (PLE), compressed convolutional attention (CCA), manifold-constrained hyper-connections (mHC), layer-wise attention budgeting

<!-- resource-id: llm-architecture-scaling-laws__attention-residual-teaching-transformers -->
- **[Attention Residual: Teaching Transformers](https://www.vizuaranewsletter.com/p/attention-residuals-teaching-transformers)** · `Blog` · Vizuara Newsletter · *2026-04-06*
  Explains Moonshot AI's Attention Residuals (AttnRes), which replace fixed-weight residual connections with learned depth-wise softmax attention over prior layers, reported as a ~25% compute efficiency gain in Kimi.
  *Key concepts:* PreNorm dilution (O(L) growth), pseudo-query vectors, depth-time duality, convex-combination bound, Block AttnRes, gradient flow

<!-- resource-id: llm-architecture-scaling-laws__a-visual-guide-to-gemma-4 -->
- **[A Visual Guide to Gemma 4](https://substack.com/@maartengrootendorst/p-200261831)** · `Blog` · Maarten Grootendorst (Exploring Language Models) · *2026-04-03*
  A visual walkthrough of Google DeepMind's Gemma 4 family (E2B/E4B, 31B dense, 26B-A4B MoE), covering shared architecture and the efficiency and inference-acceleration techniques that define it.
  *Key concepts:* interleaved local/global attention, per-layer embeddings, pruned RoPE (p-RoPE), grouped-query attention, Mixture of Experts, Multi-Token Prediction (MTP) drafters, KV cache sharing

<!-- resource-id: llm-architecture-scaling-laws__understanding-deepseek-s-multi-head-latent-attention-mla -->
- **[Understanding DeepSeek's Multi-Head Latent Attention (MLA)](https://www.shashankshekhar.com/blog/flashmla/flashmla-1-mla)** · `Blog` · Shashank Shekhar · *2026-02-09*
  Walks through MLA, which compresses the KV cache via low-rank factorization to a latent dimension, achieving ~64× cache reduction versus standard MHA while preserving quality via the "absorption trick."
  *Key concepts:* low-rank KV compression, absorption trick, memory-compute tradeoff, latent-space attention, query compression, MQA comparison

<!-- resource-id: llm-architecture-scaling-laws__deepseek-v4-architecture -->
- **[DeepSeek v4 Architecture](https://www.k-a.in/DeepSeek-V4.html)** · `Blog` · k-a.in (arjun) · *—* · ⚠️unverified
  A component breakdown of DeepSeek V4's architecture, centered on its residual-stream and attention-compression innovations for extreme context lengths.
  *Key concepts:* manifold-constrained hyper-connections (mHC), compressed sparse attention (CSA), heavily compressed attention (HCA), sequence compression, long-context KV reduction

<!-- resource-id: llm-architecture-scaling-laws__glm-5-technical-report-from-vibe-coding-to-agentic-engineering -->
- **[GLM-5 Technical Report (from Vibe Coding to Agentic Engineering)](https://arxiv.org/pdf/2602.15763)** · `Paper` · arXiv (Zhipu/GLM team) · *2026-02-25*
  Introduces GLM-5, positioned as an evolution from code generation ("vibe coding") toward autonomous agentic engineering, with an emphasis on tool use, long-context reasoning, and training-efficiency methods.
  *Key concepts:* agentic engineering paradigm, extended context windows, instruction following, tool use / function calling, training-efficiency optimization

<!-- resource-id: llm-architecture-scaling-laws__linear-attention-explained -->
- **[Linear Attention Explained](https://sustcsonglin.github.io/blog/2024/deltanet-1/)** · `Blog` · Songlin Yang · *—*
  Derives linear attention as recurrent associative memory, explains interference in additive outer-product updates, and introduces DeltaNet's error-correcting state update. Connects the delta rule to online squared-error minimization and examines retrieval-focused experiments. The page does not display a publication date.
  *Key concepts:* linear attention, recurrent associative memory, DeltaNet, delta rule, in-context retrieval, test-time training

<!-- resource-id: llm-architecture-scaling-laws__linear-attention-explained-part-1 -->
- **[Linear Attention Explained Part 1](https://sustcsonglin.github.io/blog/2024/deltanet-1/)** · `Blog` · Songlin Yang · *—*
  An author-written companion to the NeurIPS 2024 DeltaNet paper, covering the model's associative-memory interpretation, error-correcting updates, and retrieval behavior. This is the same source as the preceding entry; its visible text does not establish a publication date.
  *Key concepts:* linear attention, DeltaNet, associative memory, delta rule, retrieval interference

<!-- resource-id: llm-architecture-scaling-laws__llm-frontier-overview -->
- **[LLM FRONTIER OVERVIEW](https://x.com/CopyRebeldia/status/2091231950774112412)** · `Video` · X · *2026-08-23*
  LLM OVERVIEW
  *Key concepts:* —

<!-- resource-id: llm-architecture-scaling-laws__notes-on-midtraining -->
- **[Notes on Midtraining](https://cameronrwolfe.substack.com/p/midtraining-notes)** · `Book` · Cameron R. Wolfe, Ph.D. · *2026-08-24* · ⭐
  Notes on Midtraining LLM
  *Key concepts:* —

<!-- resource-id: llm-architecture-scaling-laws__you-could-have-come-up-with-kimi-delta-attention -->
- **[You Could Have Come Up With Kimi Delta Attention](https://blog.doubleword.ai/you-could-have-come-up-with-kimi-delta-attention)** · `Blog` · Unknown · *2026-09-09* · ⭐
  Kimi Delta Attention
  *Key concepts:* —

<!-- resource-id: llm-architecture-scaling-laws__how-did-we-go-from-gpt-2-to-kimi3 -->
- **[How did we go from GPT-2 to Kimi3?](https://programmerftw.github.io/llm-breakdown-/#s8)** · `Blog` · Unknown · *—*
  How did we go from GPT-2 to Kimi3?
  *Key concepts:* —

<!-- resource-id: llm-architecture-scaling-laws__olmo-3-from-scratch-a-standalone-notebook -->
- **[Olmo 3 From Scratch: A Standalone Notebook](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch05/13_olmo3/standalone-olmo3.ipynb)** · `Repo` · Sebastian Raschka · *—*
  A minimal PyTorch reimplementation of Olmo 3 model inference, with support for base, instruction, and reasoning checkpoints. It maps the architecture onto transparent code instead of relying on a separate LLM modeling library.
  *Key concepts:* Olmo 3, Transformers, PyTorch, Model architecture, Open models

<!-- resource-id: llm-architecture-scaling-laws__hysparse2-hybrid-sparse-attention-with-two-level-kv-sharing -->
- **[HySparse2: Hybrid Sparse Attention with Two-Level KV Sharing](https://arxiv.org/abs/2609.26368)** · `Paper` · Jianyu Wei, Yizhao Gao et al. / arXiv · *2026-09-22*
  Proposes two levels of KV sharing across a hybrid sparse-attention self-decoder and cross-decoder. By constructing cross-decoder caches from self-decoder states, the method can skip cross-decoder prefill work; the paper evaluates the resulting trade-offs in cache size, retrieval, and multi-turn agent tasks.
  *Key concepts:* Sparse attention, KV sharing, Sliding-window attention, Prefill efficiency, Long-context retrieval

<!-- resource-id: llm-architecture-scaling-laws__gated-deltanet-2-decoupling-erase-and-write-in-linear-attention -->
- **[Gated DeltaNet-2: Decoupling Erase and Write in Linear Attention](https://arxiv.org/abs/2605.22791)** · `Paper` · Ali Hatamizadeh, Yejin Choi and Jan Kautz / arXiv · *2026-05-21*
  Generalizes delta-rule attention by separating channel-wise erasure and writing instead of tying both operations to one scalar gate. The abstract connects the recurrent memory update to a chunkwise training algorithm and reports retrieval and language-modeling results in a controlled model/data setting.
  *Key concepts:* Linear attention, Delta rule, Fast weights, Channel-wise gating, Chunkwise training

<!-- resource-id: llm-architecture-scaling-laws__sliding-window-beats-linear-attention -->
- **[Sliding-window beats linear attention](https://arxiv.org/abs/2608.28444)** · `Paper` · Alexia Jolicoeur-Martineau et al. / arXiv · *2026-08-28*
  Compares sliding-window attention with attention sinks against retrofitting existing LLMs with linear attention. Its results argue for a strong no-additional-training baseline under limited adaptation budgets; they do not establish that sliding windows dominate linear-attention models trained from scratch.
  *Key concepts:* Sliding-window attention, Attention sinks, Linear attention, KV cache, Controlled baselines

<!-- resource-id: llm-architecture-scaling-laws__attention-residuals -->
- **[Attention Residuals](https://k-a.in/AttnRes.html)** · `Blog` · arjun / k-a.in · *—*
  An illustrative PyTorch walkthrough of Full and Block Attention Residuals, using learned queries to weight earlier layer outputs or block summaries. It uses dummy layers and forward-pass visualizations to explain depth-wise attention, not a trained-model reproduction or benchmark.
  *Key concepts:* Attention residuals, Depth-wise attention, Residual connections, RMSNorm, PyTorch

<!-- resource-id: llm-architecture-scaling-laws__deltanet-explained-part-ii-the-parallel-algorithm -->
- **[DeltaNet Explained (Part II): the parallel algorithm](https://sustcsonglin.github.io/blog/2024/deltanet-2)** · `Blog` · Songlin Yang · *—*
  Explains why a straightforward parallel scan is unattractive for DeltaNet and develops a compact WY representation of its accumulated state transitions. The derivation turns recurrent delta updates into chunkwise matrix operations, connecting sequence parallelization with hardware-efficient training.
  *Key concepts:* DeltaNet, Delta rule, WY representation, Chunkwise parallelism, Linear attention

<!-- resource-id: llm-architecture-scaling-laws__fast-weight-attention-for-continual-learning -->
- **[Fast Weight Attention for Continual Learning](https://arxiv.org/abs/2608.27763)** · `Paper` · Yifan Zhang, Steve Ta et al. / arXiv · *2026-08-27*
  Treats a recurrent fast-weight state update as an online learning rule and separates temporal alignment, plasticity, forgetting, and limited rehearsal. The abstract derives normalized update families and parallel forms under a specified prefix-prediction objective; its language-modeling and length-extrapolation results are not a general solution to continual learning.
  *Key concepts:* Fast weights, Continual learning, Recurrent memory, Temporal alignment, Sequence parallelism

<!-- resource-id: llm-architecture-scaling-laws__an-infra-oriented-diagram-of-the-deepseek-v3-architecture -->
- **[An infra-oriented diagram of the DeepSeek-V3 architecture](https://deepseek-v3.ezyang.com/studies/01-deepseek-diagram.html)** · `Blog` · Edward Z. Yang · *—*
  Reframes DeepSeek-V3 around matrix operations, tensor shapes, parameter counts, and activations needed for backward computation. The accompanying prose explains why an infrastructure-oriented diagram differs from a mathematical latent-space view, including fused projections and the relative size of expert parameters.
  *Key concepts:* DeepSeek-V3, Multi-head latent attention, Mixture of experts, Kernel fusion, Activation memory

<!-- resource-id: llm-architecture-scaling-laws__latentmoe-toward-optimal-accuracy-per-flop-and-parameter-in-mixture-of-experts -->
- **[LatentMoE: Toward Optimal Accuracy per FLOP and Parameter in Mixture of Experts](https://arxiv.org/abs/2601.18089)** · `Paper` · Venmugil Elango, Nidhi Bhatia, Roger Waleffe et al. / arXiv · *2026-01-26*
  Examines MoE design through accuracy per FLOP and parameter across throughput-oriented and latency-sensitive inference regimes. The abstract reports hardware-aware architecture exploration up to 95B parameters and a trillion-token training horizon, with improvements over the tested standard-MoE baselines. These comparisons do not establish a globally optimal architecture for every deployment.
  *Key concepts:* Mixture of experts, Hardware-software co-design, Accuracy per FLOP, Inference cost, Design-space exploration


### Scaling laws & pretraining efficiency
<!-- resource-id: llm-architecture-scaling-laws__scaling-laws-carefully -->
- **[Scaling Laws, Carefully](https://lilianweng.github.io/posts/2026-06-24-scaling-laws/)** · `Blog` · Lilian Weng (Lil'Log) · *2026-06-24*
  A careful survey of neural scaling laws, tracing power-law loss behavior from Kaplan et al. through Chinchilla and into data-constrained regimes, stressing how sensitive extrapolations are to minor fitting choices.
  *Key concepts:* power-law loss (L ∝ N^-α + D^-β + E), compute allocation (C ≈ 6ND), Kaplan vs Chinchilla, data-constrained scaling, fitting sensitivity, parametric fitting (L-BFGS)

<!-- resource-id: llm-architecture-scaling-laws__improving-our-llm-pretraining-efficiency -->
- **[Improving our LLM Pretraining Efficiency](https://openathena.ai/blog/pretraining-speedup/)** · `Blog` · Open Athena · *2026-06-03*
  Describes refinements to Open Athena's MoE pretraining recipe that yield roughly a 6.7× theoretical speedup over a dense baseline at 1e23 FLOPs, validated via isoFLOP scaling experiments.
  *Key concepts:* Mixture of Experts (256 experts, 4 active), MuonH optimizer, Partial Key Offset (PKO), quantile load balancing, isoFLOP optimization

<!-- resource-id: llm-architecture-scaling-laws__scaling-laws-that-extrapolate-300-past-the-fit-delphi -->
- **[Scaling Laws That Extrapolate 300× Past the Fit (Delphi)](https://openathena.ai/blog/delphi/)** · `Blog` · Open Athena · *2026-05-11*
  Presents Delphi, an open scaling suite that forecasts frontier-scale model performance from small runs, accurate up to ~300× beyond the fitted range, combining a transferable scaling recipe with a two-step regression to benchmark scores.
  *Key concepts:* transferable scaling recipe, isoFLOP sweeps, token-horizon LR correction ((T₀/T)^0.3), AdamH optimizer, observational projection, power-law extrapolation

<!-- resource-id: llm-architecture-scaling-laws__understanding-the-limits-of-ai-the-compute-optimal-frontier-scaling-laws-explained -->
- **[Understanding the Limits of AI: The Compute Optimal Frontier (Scaling Laws explained)](https://www.youtube.com/watch?v=5eqRuVp65eY)** · `Video` · YouTube · *—* · ⚠️unverified
  An explainer on AI scaling laws and the compute-optimal frontier: how model loss falls predictably with parameters, data, and compute, and how to allocate a fixed compute budget between model size and training tokens.
  *Key concepts:* scaling laws, compute-optimal frontier, parameters vs data vs compute, power-law loss, compute budget allocation

<!-- resource-id: llm-architecture-scaling-laws__pretraining-kimi-k3-mini -->
- **[PRETRAINING KIMI K3 MINI](https://books.vizuara.ai/book/pretraining-a-mini-k3)** · `Book` · Viruara · *2026-08-23* · ⭐
  PRETRAINING KIMI K3 MINI
  *Key concepts:* —

<!-- resource-id: llm-architecture-scaling-laws__scaling-laws-in-large-language-models-and-toy-models -->
- **[Scaling Laws in Large Language Models and Toy Models](https://nicolaszucchet.github.io/Tutorial-scaling-laws)** · `Course` · Nicolas Zucchet · *—*
  Tutorial slides connect empirical pretraining scaling laws to model/data/compute allocation and a toy associative-memory model. The deck includes a practical section on training a model using scaling-law estimates.
  *Key concepts:* Scaling laws, Pretraining, Compute allocation, Associative memory, Language modeling

<!-- resource-id: llm-architecture-scaling-laws__pretraining-and-scaling-methodology-from-a-scientific-perspective -->
- **[Pretraining and scaling as a methodology and scientific perspective](https://jiaxuanzou0714.github.io/en/blog/2026/pretrain-scaling-methodology-scientific-perspective)** · `Blog` · Jiaxuan Zou · *—*
  An author's analysis of pretraining and scaling as an experimental methodology, using embodied-model examples to discuss transfer and model development. Treat the article as a synthesis and research perspective; the cited systems' results were not independently audited.
  *Key concepts:* Pretraining, Scaling laws, Transfer learning, Embodied AI, Research methodology

<!-- resource-id: llm-architecture-scaling-laws__the-emergence-of-sparse-attention-impact-of-data-distribution-and-benefits-of-repetition -->
- **[The emergence of sparse attention: impact of data distribution and benefits of repetition](https://arxiv.org/abs/2505.17863)** · `Paper` · Nicolas Zucchet, Francesco d'Angelo, Andrew K. Lampinen, Stephanie C. Y. Chan / arXiv · *2025-05-23*
  Studies when sparse attention emerges during training through a theoretical toy model and small-Transformer experiments. The abstract links emergence timing to task structure, architecture, optimization, and repeated examples, with validation on associative recall; it does not claim a universal account of emergent LLM capabilities.
  *Key concepts:* Sparse attention, Learning dynamics, Data repetition, Associative recall, Emergence


### Training playbooks & model reports
<!-- resource-id: llm-architecture-scaling-laws__muse-glimmer-30b-agentic-model -->
- **[Muse Glimmer 30B: An On-Device Agentic Model](https://arxiv.org/abs/2610.24628)** · `Paper` · Meta / arXiv · *2026-10-17*
  Meta's report for a dense 30B-class multimodal agent model. Pre-training uses top-256 Muse Spark logits and a KL-only loss for its first 95%, then CE-only targets for the final 5% to counter top-k truncation bias; subsequent stages include domain/agentic mid-training, SFT, on-policy distillation, and RL. This is a model-specific recipe, not a universal distillation rule.
  *Key concepts:* co-distillation, top-k teacher logits, KL-to-CE schedule, on-policy distillation, agentic training

<!-- resource-id: post-training-playbooks-reports__the-smol-training-playbook-the-secrets-to-building-world-class-llms -->
- **[The Smol Training Playbook: The Secrets to Building World-Class LLMs](https://huggingface.co/spaces/HuggingFaceTB/smol-training-playbook)** · `Blog` · Hugging Face · *2025-10-31* · ⚠️unverified
  A 200+ page interactive guide from Hugging Face's Smol Models team documenting the full pipeline behind SmolLM3 — including what worked and what failed — structured around ablations and empirical results rather than theory.
  *Key concepts:* pre-training recipes, post-training/alignment, ablation-driven development, data mixtures, training infrastructure

<!-- resource-id: post-training-playbooks-reports__how-frontier-model-training-works -->
- **[How frontier model training works](https://djdumpling.github.io/2026/01/31/frontier_training.html)** · `Blog` · djdumpling (Alex Wa) · *2026-01-31*
  A synthesis of training methodology across seven open-weight frontier models (SmolLM3, DeepSeek-R1, Kimi K2, and others), arguing that frontier training is fundamentally a systems problem where data mixture, architecture, and stability dominate algorithmic tweaks.
  *Key concepts:* GQA vs. MoE architecture choices, logit softcapping/stability, multi-stage data strategy, AdamW vs. Muon, RLVR post-training, RoPE/YaRN long-context scaling

<!-- resource-id: post-training-playbooks-reports__nvidia-nemotron-3-ultra-technical-report -->
- **[NVIDIA Nemotron 3 Ultra Technical Report](https://research.nvidia.com/labs/nemotron/files/NVIDIA-Nemotron-3-Ultra-Technical-Report.pdf)** · `Paper` · NVIDIA · *2026-06-09*
  Full-report case study of a 550B-total / 55B-active hybrid Mamba–Attention MoE: 20T-token pretraining (15T broad + 5T quality-focused), NVFP4 training, LatentMoE/MTP, and 1M-token context extension. Post-training proceeds through SFT, multi-environment RLVR, MOPD warmup, two iterative multi-teacher OPD cycles, then MTP boosting. Student-generated trajectories receive domain-teacher token-level scores; asynchronous rollout/scoring/optimization uses importance weighting and trust-region control. The warmup addresses poor student–teacher support overlap; §3.3.5 reports weaker gains in some domains, preliminary failures of full-logit matching versus sampled-token supervision, and unresolved long-horizon agentic rollout costs. The report also covers reasoning-budget control, FP4 quantization, SSM-cache optimization, evaluation, and serving. Its 5.9× GLM-5.1 throughput comparison is for a specified 8K-input/64K-output serving setup, not a universal speedup.
  *Key concepts:* hybrid Mamba–Attention MoE, LatentMoE, MTP, NVFP4 pretraining and quantization, multi-environment RLVR, two-cycle MOPD, teacher-support overlap and warmup, asynchronous importance-weighted updates, reasoning budget, 1M context, inference trade-offs

<!-- resource-id: llm-architecture-scaling-laws__introducing-nanochat -->
- **[Introducing nanochat: The best ChatGPT that $100 can buy.](https://github.com/karpathy/nanochat/discussions/1)** · `Repo` · Andrej Karpathy · *2025-10-13*
  An end-to-end walkthrough of a small chat-model training run, starting with tokenizer and pretraining data preparation and continuing through the project's training pipeline. The budget-oriented speedrun is an educational experiment, not a general cost estimate for production model training.
  *Key concepts:* Pretraining, Tokenization, Fine-tuning, Evaluation, Reproducibility

<!-- resource-id: llm-architecture-scaling-laws__nemotron-3-nano-open-efficient-mixture-of-experts-hybrid-mamba-transformer-model-for-agentic-reasoning -->
- **[Nemotron 3 Nano: Open, Efficient Mixture-of-Experts Hybrid Mamba-Transformer Model for Agentic Reasoning](https://arxiv.org/abs/2512.20848)** · `Paper` · NVIDIA / arXiv · *2025-12-23*
  Presents the Nemotron 3 Nano hybrid Mamba–Transformer MoE model and its pretraining, supervised fine-tuning, and multi-environment RL stages. The abstract situates agentic behavior and long-context support within a throughput-oriented architecture; comparative performance is limited to the report's evaluated configurations.
  *Key concepts:* Mamba, Mixture of experts, Hybrid architectures, Pretraining, Agentic RL

<!-- resource-id: llm-architecture-scaling-laws__nemotron-3-super-open-efficient-mixture-of-experts-hybrid-mamba-transformer-model-for-agentic-reasoning -->
- **[Nemotron 3 Super: Open, Efficient Mixture-of-Experts Hybrid Mamba-Transformer Model for Agentic Reasoning](https://arxiv.org/abs/2604.12374)** · `Paper` · NVIDIA / arXiv · *2026-04-14*
  Full-report case study of a 120B-total / 12B-active hybrid Mamba–Attention MoE with LatentMoE, MTP, and NVFP4 pretraining over 25T tokens (20T broad + 5T quality-focused), followed by 1M-token context extension. Post-training combines curated SFT, 21-environment RLVR, a separate SWE-RL phase for slow long-context software tasks, RLHF, and frozen-backbone MTP-head healing; the report also documents PivotRL, asynchronous GRPO, agentic/safety data, evaluation settings, FP8/FP4 and Mamba-state quantization. This is primarily an RL post-training recipe, **not** Nemotron 3 Ultra's multi-teacher OPD recipe. The reported up-to-2.2× throughput versus GPT-OSS-120B refers to the specified 8K-input/64K-output B200 benchmark and software configurations, not every serving regime.
  *Key concepts:* hybrid Mamba–Attention MoE, LatentMoE, MTP, NVFP4 pretraining, 21-environment RLVR, separate SWE-RL, RLHF, asynchronous GRPO, PivotRL, 1M context, FP4/Mamba-state quantization

<!-- resource-id: llm-architecture-scaling-laws__kimi-k3-open-frontier-intelligence -->
- **[Kimi K3: Open Frontier Intelligence](https://arxiv.org/abs/2607.24653)** · `Paper` · Kimi Team / arXiv · *2026-07-27*
  Reports Kimi K3's combination of delta attention, attention residuals, latent MoE, native vision, and long-context support. The abstract also describes distributed-training and persistent-rollout infrastructure, illustrating model–system co-design; benchmark rankings are tied to the report's evaluation suite.
  *Key concepts:* Kimi Delta Attention, Attention residuals, LatentMoE, Long-context models, Model-system co-design

<!-- resource-id: llm-architecture-scaling-laws__nvidia-nemotron-nano-2-an-accurate-and-efficient-hybrid-mamba-transformer-reasoning-model -->
- **[NVIDIA Nemotron Nano 2: An Accurate and Efficient Hybrid Mamba-Transformer Reasoning Model](https://arxiv.org/abs/2508.14444)** · `Paper` · NVIDIA / arXiv · *2025-08-20*
  Presents a hybrid Mamba–Transformer reasoning model created through pretraining, alignment, compression, and distillation. The abstract explains the architecture's motivation for long reasoning traces and distinguishes the larger pretrained base from the compressed deployment model.
  *Key concepts:* Mamba, Hybrid architectures, Model compression, Distillation, Reasoning efficiency

<!-- resource-id: llm-architecture-scaling-laws__nvidia-nemotron-3-efficient-and-open-intelligence -->
- **[NVIDIA Nemotron 3: Efficient and Open Intelligence](https://arxiv.org/abs/2512.20856)** · `Paper` · NVIDIA / arXiv · *2025-12-24*
  A family-level white paper outlining Nemotron 3's hybrid MoE design, post-training approach, and deployment goals. It provides context for the separate Nano, Super, and Ultra reports; forward-looking release plans in this edition are not treated as evidence that every artifact was already available.
  *Key concepts:* Mixture of experts, Mamba, NVFP4, Agentic RL, Reasoning budgets

<!-- resource-id: llm-architecture-scaling-laws__nemotron-3-5-super-and-lightning -->
- **[NVIDIA Nemotron 3.5 Super and Lightning](https://research.nvidia.com/labs/nemotron/Nemotron-3.5-Super-and-Lightning/)** · `Blog` · NVIDIA Nemotron · *2026-10-14*
  Official overview of hybrid Mamba–Transformer MoE models: Super is a multimodal 120B/12B-active model, while Lightning is a 30B/3B-active text model. It links the technical report and describes long-context training, distillation, native speculative decoding, and quantization; benchmark and systems claims were not independently reproduced.
  *Key concepts:* Hybrid Mamba–Transformer, Mixture of experts, Multimodal models, Speculative decoding, Distillation

<!-- resource-id: llm-architecture-scaling-laws__nemotron-3-5-bolt-24gb -->
- **[NVIDIA Nemotron 3.5 Bolt 74B-A9B 24GB](https://research.nvidia.com/labs/nemotron/Nemotron-3.5-Bolt-24GB/)** · `Blog` · NVIDIA Nemotron · *2026-10-15*
  Official overview of a compressed 74B/9B-active vision-language derivative of Super VL for local 24 GB deployment. The page attributes its memory target to structured compression and native 2-bit quantization and links the full technical report and model cards; its speed/quality comparisons are configuration-specific claims.
  *Key concepts:* Model compression, Quantization, Hybrid MoE, Local inference, Speculative decoding

<!-- resource-id: llm-architecture-scaling-laws__reflection-beam-1-0-501b-a23b -->
- **[Reflection Beam 1.0 — 501B-A23B model card](https://huggingface.co/reflection/Beam-1.0-501B-A23B)** · `Blog` · Reflection / Hugging Face · *—*
  Official model card for a 501B-total, 23B-active sparse MoE text model. It specifies gated GQA with sliding-window attention, a one-million-token context, and BF16/FP8/NVFP4 variants; benchmark figures are publisher-reported and the technical report is still marked forthcoming on the card.
  *Key concepts:* Sparse MoE, Sliding-window attention, Long context, Reasoning models, Quantization

<!-- resource-id: llm-architecture-scaling-laws__nemotron-h-a-family-of-accurate-and-efficient-hybrid-mamba-transformer-models -->
- **[Nemotron-H: A Family of Accurate and Efficient Hybrid Mamba-Transformer Models](https://arxiv.org/abs/2504.03624)** · `Paper` · NVIDIA / arXiv · *2025-04-04*
  Presents hybrid Mamba–Transformer models that replace many attention layers with recurrent state-space layers to reduce inference work. The report also introduces MiniPuzzle pruning/distillation and an FP8 training recipe; accuracy and throughput comparisons are model- and configuration-specific, not an unconditional advantage over Transformers.
  *Key concepts:* Mamba, Hybrid architectures, Model pruning, Distillation, FP8 training

<!-- resource-id: llm-architecture-scaling-laws__ling-and-ring-2-6-technical-report-efficient-and-instant-agentic-intelligence-at-trillion-parameter-scale -->
- **[Ling and Ring 2.6 Technical Report: Efficient and Instant Agentic Intelligence at Trillion-Parameter Scale](https://arxiv.org/abs/2606.15079)** · `Paper` · Ang Li, Ben Liu, Bin Han et al. / arXiv · *2026-06-13*
  Describes upgrading Ling-2.0 through architectural migration and post-training to separate fast-response and deeper-reasoning model variants. The abstract combines hybrid Lightning Attention/MLA, token-efficiency objectives, and KPop asynchronous agent training across interactive environments. Capability and efficiency improvements are report claims tied to this model family, not independently validated deployment results.
  *Key concepts:* Architectural migration, Hybrid attention, Token efficiency, Agentic RL, Asynchronous training

### LinkedIn saves · Aug–Nov 2026
<!-- resource-id: linkedin-saved-7506741683854831617 -->
- **[The Nemotron team (@NVIDIA's AI lab) has been doing really cool architectural work over the past few years (scaling SSMs / mamba, hybrid models, Laten](https://www.linkedin.com/feed/update/urn:li:activity:7506741683854831617/)** · `Blog` · Aleksa Gordić / LinkedIn · *2026-09-18* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Aleksa Gordić. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* LLM architecture, LinkedIn saved post

<!-- resource-id: linkedin-saved-7504091403271008258 -->
- **[I've asked GPT-6-Astra to read the DeepSeek v4.1 Flash paper and compare it to the original Transformer architecture in 3D - you can zoom in an inspec](https://transformer-architecture.petergostev.chatgpt.site/)** · `Blog` · Peter Gostev / LinkedIn · *2026-09-11* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Peter Gostev. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* LLM architecture, LinkedIn saved post

### X review · November 2026

<!-- resource-id: llm-architecture-scaling-laws__looped-transformers-thinking-twice -->
- **[Looped Transformers: Thinking twice with the same weights](https://dlouapre-looped-transformers.hf.space/)** · `Blog` · David Louapre · *2026-11-25* · ⭐
  Explains how Inkling 2 Mini and GLM-5.4 reuse a middle block to trade extra inference compute for fewer stored weights. Small controlled experiments show that more passes extend multi-step reasoning but do not add memorized knowledge; gating prevents repeated passes from blowing up the hidden state, and gains flatten beyond the loop depths seen in training.
  *Key concepts:* Looped transformers, Weight sharing, Test-time compute, Latent reasoning, Adaptive computation

<!-- resource-id: llm-architecture-scaling-laws__interpreting-inkling-2-small -->
- **[Interpreting Inkling 2 Small](https://sunt-ing.github.io/en/p/inkling-2-small/)** · `Blog` · Ting Sun · *2026-11-24*
  A detailed independent synthesis of Inkling 2 Small's 594B-total/17B-active MoE, attention and cross-depth mixing, end-to-end FP4 recipe, DSpark decoding head, mixed RL, StableReinforce, safety interventions, and post-training customizability. It is especially useful for connecting scattered model-card and team disclosures, while its architecture interpretations and benchmark comparisons remain the author's analysis.
  *Key concepts:* Inkling 2 Small, Mixture of experts, FP4 training, StableReinforce, Model customizability

<!-- resource-id: llm-architecture-scaling-laws__marin-535b-architecture-decisions -->
- **[Architecture Decisions for Marin 535B-A23B](https://openathena.ai/blog/marin-535b-architecture/)** · `Blog` · Larry Dial / Open Athena · *2026-11-09* · ⭐
  An unusually transparent account of choosing and de-risking a 535B-total/23B-active MoE for an 18T-token run on 768 GB200s. The article ties each component—LatentMoE, expert parallelism, gated norm, XSA, QK scaling, local/global attention, Hyperball optimizers, and linear LR decay—to measured MFU, stability, inference, deadline, and token-dropping trade-offs rather than presenting the final recipe as universally optimal.
  *Key concepts:* Large-scale pretraining, LatentMoE, Expert parallelism, Hyperball optimizer, Training stability

<!-- resource-id: llm-architecture-scaling-laws__perplexity-and-intelligence -->
- **[Perplexity and Intelligence](https://openai.com/index/perplexity-and-intelligence/)** · `Blog` · Jakub Pachocki / OpenAI · *2026-11-22*
  Argues that held-out pretraining cross-entropy remains a durable measure of the latent capability substrate beneath prompting and post-training, and proposes cross-lab perplexity transparency as one input to shared safety pacing limits. The post also states the metric's major weaknesses: incompatible datasets and mixtures, no direct mapping to valued tasks, omission of post-training gains, and an unknown entropy floor.
  *Key concepts:* Perplexity, Cross-entropy loss, Pretraining progress, Emergent capabilities, AI safety pacing
