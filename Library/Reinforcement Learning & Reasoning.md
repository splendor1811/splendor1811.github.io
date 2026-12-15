# Reinforcement Learning & Reasoning

[[Library|← Back to Library index]] · Related: [[Post-Training & Alignment]] · [[Agents, Memory & Retrieval]] · [[Distributed Training]]

Reinforcement learning foundations, policy optimization, rewards, and reasoning. Async RL and rollout-training infrastructure are grouped alongside the algorithms they support.

**Suggested reading order:** RL foundations and policy gradients → LLM policy optimization → a small GRPO reasoning lab → reward design and held-out evaluation → test-time reasoning → async RL and training–inference mismatch → scaling to agents. The Roadmap page selects the core readings for each stage.

### Courses & books (start here)
<!-- resource-id: reinforcement-learning__hands-on-modern-rl -->
- **[Hands-On Modern RL](https://github.com/walkinglabs/hands-on-modern-rl)** · `Repo` · GitHub (walkinglabs) · *2026-06-18* · 🔁
  A practice-first, open-source curriculum that walks from classical control (CartPole, DQN, PPO) all the way to modern LLM post-training, with runnable Python code and visual training metrics. Bridges foundational RL with contemporary alignment and agentic techniques.
  *Key concepts:* deep RL fundamentals, RLHF/DPO/GRPO/RLVR, agentic multi-turn credit assignment, preference optimization, multimodal RL, training debugging

<!-- resource-id: reinforcement-learning__stanford-cs224r-deep-reinforcement-learning -->
- **[Stanford CS224R Deep Reinforcement Learning](https://www.youtube.com/playlist?list=PLoROMvodv4rPwxE0ONYRa_itZFdaKCylL)** · `Course` · YouTube (Stanford) · *2025* · ⚠️unverified
  Stanford's graduate deep-RL course (Spring 2025 recordings), spanning imitation learning through model-based, multi-task, and hierarchical RL to research frontiers.
  *Key concepts:* imitation learning, policy gradients & actor-critic, model-based RL, multi-task & hierarchical RL, offline RL, RL frontiers

<!-- resource-id: reinforcement-learning__the-ultimate-guide-to-rl-environments -->
- **[The Ultimate Guide to RL Environments](https://huggingface.co/spaces/AdithyaSK/rl-environments-guide)** · `Blog` · Hugging Face Spaces · *—* · ⚠️unverified
  A practitioner-oriented guide to building and scaling reinforcement-learning environments in the LLM era, covering environment design fundamentals and the scaling considerations that arise when training language models.
  *Key concepts:* RL environment construction, verifiable-reward design, scaling environments for LLMs, environment frameworks, HF ecosystem tooling

<!-- resource-id: reinforcement-learning__cs-185-285-deep-reinforcement-learning-decision-making-and-control-spring-2026 -->
- **[CS 185/285 Deep Reinforcement Learning (Spring 2026)](https://rail.eecs.berkeley.edu/deeprlcourse/)** · `Course` · UC Berkeley / Sergey Levine · *2026* · ⭐
  Official course syllabus, lecture slides and homework. Begin with RL basics, policy gradients and actor–critic; its later LLM RL and offline RL material connects those foundations to modern post-training.
  *Key concepts:* imitation learning, RL basics, policy gradients, actor–critic, LLM RL, offline RL

<!-- resource-id: reinforcement-learning__training-agents-3-reinforcement-learning -->
- **[ Training Agents 3: Reinforcement Learning](https://www.youtube.com/watch?v=ztdTed5egrM)** · `Video` · Unknown · *2026-08-23*

Training Agents 3: Reinforcement Learning
  *Key concepts:* —

<!-- resource-id: reinforcement-learning__a-curriculum-for-post-training-agents -->
- **[A curriculum for post-training agents](https://huggingface.co/blog/huggingface/train-agents)** · `Course` · Hugging Face · *2026-10-20* · 🔁
  A structured learning path from SFT on expert traces through on-policy distillation, single-turn GRPO, stateful RL environments, and asynchronous GRPO inside the deployment agent harness. It clarifies the changing supervision and artifacts at each stage—traces for SFT, teacher signals for distillation, scalar rewards for RL, then full environment runs—and links the associated talks, slides, projects, and TRL/OpenEnv documentation; it is a curriculum, not an empirical comparison of the methods.
  *Key concepts:* Agentic post-training curriculum, SFT, On-policy distillation, GRPO, RL environments, Agent harnesses, AsyncGRPOTrainer

<!-- resource-id: reinforcement-learning__a-survey-of-reinforcement-learning-for-large-reasoning-models -->
- **[A Survey of Reinforcement Learning for Large Reasoning Models](https://arxiv.org/abs/2509.08827)** · `Paper` · Kaiyan Zhang et al. / arXiv · *2025-09-10*
  Surveys RL for reasoning language models across algorithms, data, infrastructure, and downstream applications. The abstract frames scalability as a joint systems and methodology challenge, not just an increase in compute.
  *Key concepts:* Reinforcement learning, Reasoning models, RL infrastructure, Training data, Scalability

<!-- resource-id: reinforcement-learning__policy-gradient-algorithms -->
- **[Policy Gradient Algorithms](https://lilianweng.github.io/posts/2018-04-08-policy-gradient)** · `Blog` · Lilian Weng · *2018-04-08*
  Builds policy-gradient intuition from policies, returns, state distributions, value functions, and advantages before deriving the policy-gradient theorem. The broader article provides a map of actor-critic and policy-optimization methods; this note is grounded in the foundations and theorem setup, not a revalidation of every later algorithm variant.
  *Key concepts:* Policy gradients, Policy-gradient theorem, Advantage estimation, Actor-critic, On-policy learning

<!-- resource-id: reinforcement-learning__value-functions-and-policies -->
- **[Value Functions and Policies](https://mattlanders.net/value-functions-and-policies.html)** · `Blog` · Matthew Landers · *2026-06-18*
  Develops the relationship between policies, returns, state values, and action values with compact notation and examples. It is a useful bridge before policy gradients and actor–critic methods, especially for separating what a policy chooses from what a value function predicts.
  *Key concepts:* Policy, Return, State-value function, Action-value function, Bellman equations, Actor–critic foundations


### Policy optimization & tricks
<!-- resource-id: reinforcement-learning__grpo-tricks-for-making-rl-actually-work -->
- **[GRPO++: Tricks for Making RL Actually Work](https://cameronrwolfe.substack.com/p/grpo-tricks)** · `Blog` · Cameron R. Wolfe (Substack) · *2026-01-05*
  A deep dive into Group Relative Policy Optimization and the practical modifications that make it stable at scale — decoupled clipping, dynamic sampling, token-level loss aggregation, and overlong reward shaping. Addresses entropy collapse, instability, and poor sample efficiency in vanilla GRPO.
  *Key concepts:* group-relative advantages, decoupled/asymmetric clipping, entropy collapse, token-level loss aggregation, truncated importance sampling, GSPO/GMPO/CISPO variants

<!-- resource-id: reinforcement-learning__beyond-ppo-the-new-wave-of-policy-optimization-techniques -->
- **[Beyond PPO — The New Wave of Policy Optimization Techniques](https://ydnyshhh.github.io/posts/policy_optimization)** · `Blog` · ydnyshhh.github.io · *2025-12-28*
  Traces the evolution of policy-optimization methods for LLM post-training beyond PPO, covering GRPO's critic-free baseline and newer variants (GSPO, DAPO, CISPO, GMPO, RSPO, SAPO) that target instabilities in long-horizon reasoning.
  *Key concepts:* critic-free baselines, trust-region/soft-gating design, sequence vs. token-level optimization, importance-sampling ratios, long-CoT variance management

<!-- resource-id: reinforcement-learning__rubric-based-rewards-for-rl -->
- **[Rubric-Based Rewards for RL](https://cameronrwolfe.substack.com/p/rubric-rl)** · `Blog` · Cameron R. Wolfe (Substack) · *2026-02-16*
  Explores rubric-based rewards as a way to extend RL beyond verifiable domains (math, code) into subjective tasks like creative writing and scientific reasoning, decomposing desired behavior into interpretable criteria that LLM judges can score.
  *Key concepts:* rubric-based rewards (RaR), LLM-as-a-judge, RLVR vs. open-ended domains, instance-specific rubrics, reward aggregation, reward hacking mitigation

<!-- resource-id: reinforcement-learning__teaching-a-language-model-arithmetic-with-reinforcement-learning -->
- **[Teaching a Language Model Arithmetic with Reinforcement Learning](https://samikhan.ai/blog/countdown-rl.html)** · `Blog` · Sami Khan · *2026-01*
  A hands-on writeup of training LLMs with RL on the Countdown Numbers Game, surfacing sharp lessons about reward design — including a model that gamed the closeness reward by simply restating the target. Scaling from a collapsing 4B to a stable 30B MoE reached 50% exact-match on unseen puzzles.
  *Key concepts:* reward hacking, closeness/exponential-decay rewards, PRIME-RL token-level masking, pre-computed dataset verification, model-scale training stability

<!-- resource-id: reinforcement-learning__the-engineering-handbook-for-grpo-lora-verl-qwen2-5-multi-gpu -->
- **[The Engineering Handbook for GRPO+LoRA (verl, Qwen2.5 multi-GPU)](https://medium.com/@weyaxi1/the-engineering-handbook-for-grpo-lora-with-verl-training-qwen2-5-on-multi-gpu-b2431a2a8e92)** · `Blog` · Medium (Weyaxi) · *2026-01-02*
  A practical engineering guide to training Qwen2.5-3B with GRPO + LoRA on multi-GPU (4× A100) using verl, sharing optimizations that cut training from 9.5 to 6 hours and documenting how binary rewards pushed toward shorter responses.
  *Key concepts:* GRPO memory savings vs. PPO, data vs. tensor parallelism, gpu_memory_utilization tuning, reward-engineering trade-offs, checkpoint/infra stability, format overfitting

<!-- resource-id: reinforcement-learning__tiny-rl -->
- **[Tiny-RL](https://github.com/0xD4rky/Tiny-RL)** · `Repo` · GitHub (0xD4rky) · *—*
  A compact lab repository implementing multiple RL algorithms (GRPO, DAPO, Reinforce++) for training LLMs on mathematical tasks, with a configurable YAML-driven training framework for comparing methods.
  *Key concepts:* GRPO/DAPO/Reinforce++, math-task reward models, vLLM rollouts, YAML-configured hyperparameters, replay buffers, Weights & Biases logging

<!-- resource-id: reinforcement-learning__reinforcement-learning-without-verifiable-rewards-will-brown-prime-intellect -->
- **[Reinforcement Learning without Verifiable Rewards — Will Brown, Prime Intellect](https://www.youtube.com/watch?v=AQv3qRCG6Gw&t=1s)** · `Blog` · Will Brown · *2026-08-24* · ⭐
  Reinforcement Learning without Verifiable Rewards — Will Brown, Prime Intellect
  *Key concepts:* —

<!-- resource-id: reinforcement-learning__frognano-training-a-4b-coding-agent-via-online-task-synthesis -->
- **[FrogNano: Training a 4B Coding Agent via Online Task Synthesis](https://microsoft.github.io/debug-gym/static/papers/frognano_technical_report.pdf)** · `Paper` · Microsoft · *2026-09-09* · ⭐
  RL with synthetic data by Microsoft 09/09
  *Key concepts:* —

<!-- resource-id: reinforcement-learning__gspo-in-ms-swift -->
- **[Group Sequence Policy Optimization (GSPO)](https://swift.readthedocs.io/en/latest/Instruction/GRPO/AdvancedResearch/GSPO.html)** · `Blog` · MS-Swift documentation · *—*
  Documents sequence-level importance weighting for Group Sequence Policy Optimization and its relationship to token-level variants. The guide explains configuration choices within Swift's GRPO training stack, so examples need to be matched to the installed version.
  *Key concepts:* GSPO, GRPO, Importance sampling, Policy optimization, RL infrastructure

<!-- resource-id: reinforcement-learning__best-practice-critic-optimization -->
- **[Best Practice Critic Optimization](https://arxiv.org/abs/2608.23566)** · `Paper` · Penghui Qi, Xiangxin Zhou and Wee Sun Lee / arXiv · *2026-08-24*
  Investigates instability in critic-based LLM RL and combines bounded value prediction, Monte Carlo targets, unnormalized advantages, and length-adaptive estimation into BPCO. The critic may use privileged grading information during training while the policy cannot; reported comparisons concern the evaluated reasoning and rubric-reward tasks.
  *Key concepts:* Actor-critic, Advantage estimation, Value learning, Privileged information, RL stability

<!-- resource-id: reinforcement-learning__a-reduction-of-imitation-learning-and-structured-prediction-to-no-regret-online-learning -->
- **[A Reduction of Imitation Learning and Structured Prediction to No-Regret Online Learning](https://arxiv.org/abs/1011.0686)** · `Paper` · Stéphane Ross, Geoffrey J. Gordon and J. Andrew Bagnell / arXiv · *2010-11-02*
  Studies imitation learning when the learner's own actions change its future input distribution. Reduces learning a stationary policy to online no-regret learning, with performance guarantees conditional on the reduction's assumptions. This foundational perspective helps distinguish training on expert traces from learning under the state distribution induced by the learner.
  *Key concepts:* Imitation learning, Distribution shift, No-regret learning, Sequential prediction, Stationary policies


### Scaling, continual learning & state-of-the-field
<!-- resource-id: reinforcement-learning__when-does-distillation-help-reinforcement-learning -->
- **[When Does Distillation Help Reinforcement Learning?](https://labs.baseten.co/articles/when-does-distillation-help-reinforcement-learning)** · `Blog` · Charles O'Neill, Michael Psenka et al. / Base Labs · *2026-09-23*
  Compares RL-only training with supervised distillation followed by GRPO across Qwen3 models from 0.6B to 8B on 16 reasoning tasks. In the reported experiments, teacher traces help smaller models, the advantage shrinks near 4B, and reverses at 8B; the analysis ties this to exploration entropy and the supply of mixed-reward groups rather than treating distillation as uniformly beneficial.
  *Key concepts:* Distillation, GRPO, Exploration entropy, Model scale, Reasoning tasks, Mixed-reward groups

<!-- resource-id: reinforcement-learning__agentic-rl-reading-field-guide -->
- **[Agentic RL, from the Inside Out — A Reading Field Guide](https://feijianghan.com/reports/agentic-rl/)** · `Blog` · Feijiang Han · *2026*
  Organizes papers on search agents, multi-turn environments, credit assignment, asynchronous training, and RL infrastructure into a navigable reading map. Use it as an index after the foundational RL material, then follow links to primary papers rather than treating the guide itself as evidence for every claim.
  *Key concepts:* Agentic RL, Reading roadmap, Search agents, Multi-turn environments, Credit assignment, Async training
<!-- resource-id: reinforcement-learning__mimo-v2-6-scaling-reinforcement-learning-towards-self-improvement -->
- **[MiMo-V2.6: Scaling Reinforcement Learning Towards Self-Improvement](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL/blob/main/MiMo_V2_6_technical_report.pdf)** · `Paper` · Xiaomi MiMo LLM-Core · *2026* · ⭐
  Official technical report on scaling asynchronous, mixed-task agentic RL across coding, general, visual, and cyber environments. It connects large rollout batches and long contexts with groupwise reward synthesis/advantage redistribution, reward-hacking defenses, training–inference consistency, and the released RL environment suite. Treat benchmark gains as author-reported, not independent replication.
  *Key concepts:* async GRPO, agentic RL environments, groupwise grading, reward hacking, training–inference consistency, multi-harness learning

<!-- resource-id: reinforcement-learning__rl-scaling-laws-for-llms -->
- **[RL Scaling Laws for LLMs](https://cameronrwolfe.substack.com/p/rl-scaling-laws)** · `Blog` · Cameron R. Wolfe (Substack) · *2026-04-20*
  Examines how scaling laws extend from pretraining to RL training, contrasting sigmoidal curves and power-law formulations for predicting reward gains as compute grows, and covering optimal compute-allocation strategies.
  *Key concepts:* sigmoidal vs. power-law scaling, GRPO variants (GSPO/DAPO/Dr.GRPO/TIS/CISPO), compute allocation trade-offs, difficulty-dependent regularization, inter/intra-model extrapolation

<!-- resource-id: reinforcement-learning__continual-learning-with-rl-for-llms -->
- **[Continual Learning with RL for LLMs](https://cameronrwolfe.substack.com/p/rl-continual-learning)** · `Blog` · Cameron R. Wolfe (Substack) · *2026-01-26*
  Argues that on-policy RL naturally mitigates catastrophic forgetting during continual learning, in contrast to SFT's tendency to degrade prior knowledge, connecting decades of continual-learning research with recent LLM findings.
  *Key concepts:* catastrophic forgetting, mode-seeking (reverse KL) vs. mode-covering, on-policy data, KL-divergence as forgetting predictor, confident conflicts, cross-domain generalization

<!-- resource-id: reinforcement-learning__state-of-rl-for-reasoning-llms -->
- **[State of RL for Reasoning LLMs](https://aweers.de/blog/2026/rl-for-llms/)** · `Blog` · aweers.de · *2026-03-15*
  A survey of RL algorithms for reasoning LLMs across 2024–2026, tracing the path from REINFORCE and PPO through specialized techniques, and identifying emerging consensus around critic-free training and better loss aggregation.
  *Key concepts:* critic-free training, trust-region refinement, loss-aggregation bias, group-relative advantages, verifiable-task optimization, scaling-law validation

<!-- resource-id: reinforcement-learning__best-resources-to-learn-rl-curated-thread -->
- **[Best Resources to Learn RL (curated thread)](https://x.com/cwolferesearch/status/2061827001204240599)** · `Blog` · X / Cameron R. Wolfe · *—* · ⚠️unverified
  A curated X thread pointing to high-quality resources for learning reinforcement learning — foundational courses, textbooks, and LLM-focused RL writeups.
  *Key concepts:* curated RL learning path, foundational RL courses, RLHF/RLVR resources, policy-optimization references

<!-- resource-id: reinforcement-learning__keep-the-tokens-flowing-lessons-from-16-open-source-rl-libraries -->
- **[Keep the Tokens Flowing: Lessons from 16 Open-Source RL Libraries](https://huggingface.co/blog/async-rl-training-landscape)** · `Blog` · Hugging Face Blog · *2026-03-10*
  A technical survey comparing 16 open-source RL libraries for LLM post-training, centered on async architectures that decouple inference from training, proposing seven orthogonal axes of comparison spanning orchestration, buffers, weight sync, and staleness.
  *Key concepts:* async RL training, orchestration/concurrency primitives, rollout buffer design, weight synchronization protocols, staleness & partial-rollout handling, MoE support

<!-- resource-id: reinforcement-learning__the-art-of-scaling-reinforcement-learning-compute-for-llms -->
- **[The Art of Scaling Reinforcement Learning Compute for LLMs](https://arxiv.org/abs/2510.13786)** · `Paper` · Devvrit Khatri, Lovish Madaan et al. / arXiv · *2025-10-15*
  Fits compute–performance trajectories for large-scale LLM RL and separates recipe effects on efficiency from effects on eventual performance. The abstract introduces ScaleRL as a practical outcome of the study and reports extrapolation from smaller runs, within the tested training regimes.
  *Key concepts:* RL scaling, Compute efficiency, Scaling laws, Training recipes, Predictive modeling

<!-- resource-id: reinforcement-learning__scaling-behaviors-of-llm-reinforcement-learning-post-training-an-empirical-study-in-mathematical-reasoning -->
- **[Scaling Behaviors of LLM Reinforcement Learning Post-Training: An Empirical Study in Mathematical Reasoning](https://arxiv.org/abs/2509.25300)** · `Paper` · Zelin Tan, Hejia Geng et al. / arXiv · *2025-09-29*
  An empirical study of how model size, training data, and compute interact during mathematical-reasoning RL on the Qwen2.5 dense family. It examines fitted scaling relationships and reuse of high-quality data under limited-data conditions, with conclusions bounded to that experimental family and task setting.
  *Key concepts:* RL scaling, Data efficiency, Compute budgets, Mathematical reasoning, Data reuse

<!-- resource-id: reinforcement-learning__continual-learning-via-real-time-rl-for-agents -->
- **[Continual Learning via Real-Time RL for Agents](https://rllm-project.com/post.html?post=realtime_rl.md)** · `Blog` · Linbo Liu, Yuzhe Lu, Youzhi Luo, Sijun Tan, Panpan Xu, Luke Huan / rLLM · *—*
  Studies single-rollout learning in a simulated production-style agent stream using batch-normalized advantages, then examines stale rollouts and inference–training mismatch. Results come from verifiable Java migration tasks; the authors explicitly leave noisy real-world feedback and safe live checkpoint deployment unresolved.
  *Key concepts:* Continual learning, Single-rollout RL, Batch-normalized advantages, Policy staleness, Importance sampling

<!-- resource-id: reinforcement-learning__understanding-reasoning-from-pretraining-to-post-training -->
- **[Understanding Reasoning from Pretraining to Post-Training](https://arxiv.org/abs/2607.16097)** · `Paper` · Jingyan Shen, Ang Li et al. / arXiv · *2026-07-17*
  Uses chess as a controlled testbed for connecting pretraining data and model size with subsequent reasoning-focused RL. The abstract reports that pretraining loss predicts downstream RL returns and distinguishes amplifying existing correct moves from surfacing low-probability ones, with a smaller math-domain transfer test rather than universal LLM conclusions.
  *Key concepts:* Pretraining-to-RL transfer, Reasoning, Scaling laws, Controlled experiments, RLVR

<!-- resource-id: reinforcement-learning__how-can-llm-rl-work-despite-information-theoretic-inefficiency -->
- **[How Can LLM RL Work Despite Information-Theoretic Inefficiency?](https://beren.io/2026-07-26-How-Can-LLM-RL-Work-Despite-Information-Theoretic-Inefficiency)** · `Blog` · Beren Millidge · *2026-07-26*
  Proposes a speculative explanation for effective LLM reinforcement learning despite low-bandwidth scalar rewards: the signal targets the desired objective, whereas much next-token information may be incidental to it. Strong pretraining and mid-training could make useful capabilities accessible to this targeted signal. Extends the hypothesis to sensitivity to staleness and numerical mismatch; this is an argument under reward assumptions, not a demonstrated scaling law.
  *Key concepts:* Signal-to-noise ratio, Policy gradients, Mid-training, Objective alignment, Bias-variance tradeoff


### Hands-on & lab writeups

<!-- resource-id: reinforcement-learning__scaling-pretraining-and-rl-sample-efficiency -->
- **[How scaling pretraining affects RL sample efficiency](https://promontorylabs.com/blog/warm-start-rl/)** · `Blog` · Promontory Labs · *—*
  Three small Transformers learn tic-tac-toe against the same opponent. At a 97% draw target, the largest model needed 200 PPO episodes after 100 supervised steps versus 800 without pretraining. A short warm-up could slow progress toward the harder 99% target.
  *Key concepts:* Sample efficiency, PPO, Pretraining, Scaling

<!-- resource-id: reinforcement-learning__how-to-finetune-llms-to-think-with-reinforcement-learning-grpo-from-scratch -->
- **[How to finetune LLMs to THINK with Reinforcement Learning (GRPO from scratch!)](https://www.youtube.com/watch?v=yGkJj_4bjpE)** · `Video` · Neural Breakdown with AVB (YouTube) · *2025-06-29* · ⚠️unverified
  A from-scratch PyTorch walkthrough of Group Relative Policy Optimization (GRPO), showing how to train small language models to reason step-by-step with RL — the full loop: rollouts, group-relative advantages, reward design, and the policy update.
  *Key concepts:* GRPO, reasoning fine-tuning, group-relative advantage, reward functions, KL penalty

<!-- resource-id: reinforcement-learning__building-olmo-3-for-ai-agents-nathan-lambert-slides -->
- **[Building Olmo 3 for AI Agents — Nathan Lambert (slides)](https://docs.google.com/presentation/d/1K3bM3K7q_CBcXzUCX7a1YvUHAycpvTKZbJElKSOdiok/edit)** · `Blog` · Nathan Lambert / CMU LTI talk · *2026-02-13* · ⚠️unverified
  Slide deck ("Agentic Olmos") from a CMU LTI talk on building the fully open Olmo 3 model family for agentic use, covering the post-training recipe and design choices behind agent-capable open models.
  *Key concepts:* Olmo 3, open post-training, agentic LLMs, RL post-training, AI2 open models

<!-- resource-id: reinforcement-learning__minimax-2-5-rl-thread -->
- **[MiniMax 2.5 RL (thread)](https://x.com/neural_avb/status/2022715561390776524)** · `Blog` · @neural_avb (X) · *2026-02-13* · ⚠️unverified
  A clear explainer of the RL architecture behind MiniMax M2.5, centered on the CISPO algorithm and its reward structure (process rewards, completion-time rewards, reward-to-go) — CISPO clips importance-sampling weights rather than token updates so all tokens contribute to gradients.
  *Key concepts:* CISPO, importance-sampling clipping, process rewards, reward-to-go, Forge RL framework

<!-- resource-id: foundations-interviews-meta__cs336-study-notes-grpo-for-math-reasoning-on-lambda-cloud -->
- **[CS336 Study Notes: GRPO for Math Reasoning on Lambda Cloud](https://bearbearyu1223.github.io/posts/grpo-math-reasoning-lambda-cloud/)** · `Blog` · Han Yu · *2026-02-08*
  Post 15 of a CS336 study-notes series: a practical GRPO implementation that lifts Qwen2.5-Math-1.5B from ~6% to ~25% accuracy, training on 2×H100 (Lambda Cloud) with vLLM inference on GPU 0 and policy training on GPU 1 to eliminate memory contention.
  *Key concepts:* GRPO, group-normalized advantages, 2-GPU vLLM/trainer split, math-reasoning reward design, off-policy training with PPO clipping, Lambda Cloud setup

<!-- resource-id: reinforcement-learning__reinforcement-learning-environments-for-ai-agents -->
- **[Reinforcement Learning environments and how to build them](https://unsloth.ai/blog/rl-environments)** · `Blog` · Unsloth / NVIDIA collaborators · *2026-03-13*
  Explains the policy-environment-reward loop for training agents and the role of executable task environments. The walkthrough connects Unsloth with NeMo RL, NeMo Gym, and synthetic-data tools, while distinguishing supervised demonstrations from reward-driven learning.
  *Key concepts:* Reinforcement learning, Agent environments, Reward design, NeMo RL, Synthetic data

<!-- resource-id: reinforcement-learning__mithrl-minimal-rl-training-for-language-models -->
- **[mithrl: Minimal RL Training for Language Models](https://github.com/omkaark/mithrl)** · `Repo` · omkaark / mithrl contributors · *—*
  A compact RL training implementation built around a swappable chat-model interface, vLLM rollouts, and local PEFT adapters. Its README offers a small math-training example intended to make the training loop inspectable.
  *Key concepts:* Reinforcement learning, RL infrastructure, vLLM, LoRA, Rollout generation

<!-- resource-id: reinforcement-learning__training-search-agents-with-grpo -->
- **[Training Search Agents with GRPO](https://jasperlu.com/blog/training-search-agents-grpo)** · `Blog` · Jasper Lu · *—*
  Introduces agent RL through a search task over financial filings, using a simplified Harness-1 environment and group-relative policy optimization. The write-up exposes dataset subsets and training artifacts, making reward design and retrieval behavior concrete without assuming results generalize beyond the evaluated corpus.
  *Key concepts:* GRPO, Search agents, Reward design, Retrieval, Training evaluation

<!-- resource-id: reinforcement-learning__openenv-integration-for-training-llms-with-environments -->
- **[OpenEnv Integration for Training LLMs with Environments](https://huggingface.co/docs/trl/main/en/openenv)** · `Blog` · Hugging Face / TRL documentation · *—*
  Documents stateful GRPO episodes through OpenEnv and TRL's environment_factory interface. The inspected example creates an environment per generation, resets episode state, exposes typed methods as tools, and reads rewards from the final environment state; this is an integration guide rather than evidence of general agent competence.
  *Key concepts:* GRPO, OpenEnv, Stateful environments, Tool calling, Reward design

<!-- resource-id: reinforcement-learning__browser-control-with-grpo-reinforcement-learning -->
- **[Browser Control with GRPO Reinforcement Learning](https://docs.liquid.ai/examples/laptop-examples/browser-control)** · `Blog` · Liquid AI / documentation · *—*
  Shows a browser-RL training setup for LFM2-350M on MiniWoB's click-test task using BrowserGym through OpenEnv, TRL's GRPOTrainer, and vLLM rollouts. The guide contrasts full fine-tuning with LoRA, but its inspected experiment is a simple button-click task; more complex flight booking is future work, not an evaluated capability.
  *Key concepts:* BrowserGym, OpenEnv, GRPO, MiniWoB, LoRA


### Interview
<!-- resource-id: reinforcement-learning__rl-algorithms-interview-questions -->
- **[RL Algorithms Interview Questions](https://www.k-a.in/rl-algo.html)** · `Blog` · k-a.in (Arjun Kocher) · *—* · ⚠️unverified
  A Q&A-style reference page of reinforcement-learning algorithm interview questions covering core RL concepts and algorithm design.
  *Key concepts:* RL fundamentals, value-based vs. policy-based methods, algorithm design trade-offs, interview Q&A format

### Async RL: the core problem: training–inference mismatch
<!-- resource-id: async-infrastructure-rl__is-frontier-asynchronous-rl-solved -->
- **[Is Frontier Asynchronous RL Solved?](https://luk-huang.github.io/personal-website/blog/is-frontier-asynchronous-rl-solved.html)** · `Blog` · Luke Huang · *2026-05-31* · ⭐
  A survey of frontier-scale async RL where rollout and training loops run concurrently for 2-3x throughput, and the "policy lag" staleness this introduces; it compares algorithmic (importance-sampling reshaping) versus systems (deterministic kernels, routing replay, quantization) fixes and argues sequence-level importance ratios scale with compute better than token-level ones.
  *Key concepts:* policy lag (K), token/sequence/geometric-mean importance sampling, batch-invariant kernels, TIS/MIS/M2PO clipping, bias-variance scaling

<!-- resource-id: async-infrastructure-rl__your-efficient-rl-framework-secretly-brings-you-off-policy-rl-training -->
- **[Your Efficient RL Framework Secretly Brings You Off-Policy RL Training](https://fengyao.notion.site/off-policy-rl)** · `Blog` · Feng Yao et al. (Notion) · *2025-08* · ⚠️unverified
  Argues that in modern frameworks like VeRL, using different implementations for rollout generation (vLLM) and training (FSDP) creates a numerical gap that silently converts nominally on-policy RL into off-policy training; proposes a simple importance-sampling correction to account for the discrepancy.
  *Key concepts:* rollout/training implementation gap, hidden off-policyness, importance sampling ratio, vLLM vs FSDP mismatch, VeRL

<!-- resource-id: async-infrastructure-rl__when-speed-kills-stability-demystifying-rl-collapse-from-the-training-inference-mismatch -->
- **[When Speed Kills Stability: Demystifying RL Collapse from the Training-Inference Mismatch](https://yingru.notion.site/When-Speed-Kills-Stability-Demystifying-RL-Collapse-from-the-Training-Inference-Mismatch-271211a558b7808d8b12d403fd15edda)** · `Blog` · Jiacai Liu, Yingru Li et al. (Notion) · *2025-09* · ⚠️unverified
  Establishes a stochastic-gradient-ascent (SGA) framework to explain why the training-inference mismatch causes RL collapse, decomposing the failure into a bias term (TV distance) and a variance term (χ²-divergence), and motivating a rollout-correction fix.
  *Key concepts:* SGA analysis framework, bias (TV distance) vs variance (χ²-divergence), off-policy failure modes, rollout correction, PPO sample reuse

<!-- resource-id: async-infrastructure-rl__defeating-the-trainer-generator-precision-mismatch-in-trl -->
- **[Defeating the trainer-generator precision mismatch in TRL](https://huggingface.co/spaces/aminediroHF/trainer-generator-bf16-mismatch)** · `Blog` · Hugging Face Space (aminediroHF) · *—*
  Walks through the precision mismatch that arises in TRL when the trainer and the generator operate at conflicting numerical precision (notably bf16), and how aligning precision across the distributed components removes the divergence that destabilizes RL fine-tuning.
  *Key concepts:* bf16/bfloat16 precision, trainer-generator mismatch, precision alignment, TRL, distributed RL fine-tuning

<!-- resource-id: reinforcement-learning__reliable-rl-scaling-requires-accounting-for-prefill-decode-kernel-mismatch -->
- **[Reliable RL Scaling Requires Accounting for Prefill-Decode Kernel Mismatch](https://yifanzhang-pro.github.io/Pretraining-RL-Science)** · `Blog` · Yifan Zhang et al. / Pretraining RL Science · *2026-08-09*
  Treats finite-precision actor and learner execution as part of the effective policy: identical weights need not yield identical token distributions. Recommends retaining sampling-engine probabilities, separating numerical mismatch from parameter staleness, and auditing both forward probabilities and gradients. It considers importance correction, canonical recurrent execution, higher state precision, and corrected proposals; precision alone does not guarantee equivalence.
  *Key concepts:* Actor-learner mismatch, Behavior log-probabilities, Importance sampling, Linear attention, Numerical precision

<!-- resource-id: reinforcement-learning__blackwell-native-mxfp8-and-nvfp4-reinforcement-learning-in-miles -->
- **[Blackwell-Native MXFP8 and NVFP4 Reinforcement Learning in Miles](https://lmsys.org/blog/2026-07-29-mxfp8-nvfp4-rl)** · `Blog` · Ziang Li, humans& and Miles Team / LMSYS · *2026-07-29*
  Defines a shared precision contract across rollout, training, conversion, and live weight updates. Contrasts end-to-end MXFP8 with per-token-scaled NVFP4 MoE execution using BF16 backward variants, explicit high-precision exceptions, and aligned quantizers. A Qwen3-30B-A3B ablation on eight B200s reports similar reward curves and faster rollout; NVFP4 training is slower in the measured path, and gradient spikes remain.
  *Key concepts:* MXFP8, NVFP4, Train-inference mismatch, Per-token scaling, Quantizer consistency

<!-- resource-id: reinforcement-learning__inference-frameworks-for-rlvr-weight-syncing -->
- **[Inference Frameworks for RLVR: Weight Syncing](https://zenn.dev/kaz20/articles/e3c5dfc5111f1d)** · `Blog` · Kazuki Fujii / Zenn · *2026-05-31*
  A Japanese-language explanation of trainer/rollout policy lag and vLLM's native weight-transfer lifecycle. Separates colocated CUDA IPC from NCCL transfer across GPUs, explains chunked and packed tensors, and outlines custom transport engines. It treats asynchronous rollouts as a freshness/utilization tradeoff rather than equating every asynchronous setup with a distinct off-policy algorithm.
  *Key concepts:* Weight synchronization, Policy lag, NCCL, CUDA IPC, vLLM


### Async RL: async RL systems & scale
<!-- resource-id: async-infrastructure-rl__vllm-native-rl-apis-async-weight-updates-when-training-rl -->
- **[vLLM native RL APIs: async weight updates when training RL](https://vllm.ai/blog/2026-05-28-native-rl-apis)** · `Blog` · vLLM · *2026-05-28*
  Introduces native weight-sync APIs in vLLM to standardize how training and inference engines exchange weights across RL frameworks, with pluggable transport backends and a pause/resume protocol that resolves deadlocks and enables true asynchronous RL.
  *Key concepts:* WeightTransferEngine abstraction, NCCL/CUDA-IPC backends, keep-mode pause/resume, two-phase pause (DP deadlock resolution), packed-tensor weight broadcast

<!-- resource-id: async-infrastructure-rl__rl-at-1t-scale -->
- **[RL at 1T scale](https://www.primeintellect.ai/blog/rl-at-1t-scale)** · `Blog` · Prime Intellect · *2026-06-21*
  Describes prime-rl v0.6.0 training trillion-parameter models on agentic workloads with sub-5-minute step times on GLM-5 using only 28 H200 nodes, via a disaggregated async trainer/inference architecture and aggressive low-precision and parallelism optimizations.
  *Key concepts:* disaggregated async trainer/inference, prefill/decode disaggregation, FSDP+EP+CP parallelism, block-scaled FP8 training, Router Replay (R3), Mooncake KV-cache pooling

<!-- resource-id: async-infrastructure-rl__pipelinerl-faster-on-policy-rl-for-long-sequence-generation -->
- **[PipelineRL: Faster On-policy RL for Long Sequence Generation](https://arxiv.org/pdf/2509.19128)** · `Paper` · arXiv · *2025-09-30*
  Presents PipelineRL, which uses pipeline parallelism to overlap rollout collection with gradient updates, cutting idle time and accelerating RL on long-sequence generation tasks while keeping data as close to on-policy as possible.
  *Key concepts:* pipeline parallelism, overlapping rollout/gradient computation, on-policy data freshness, long-sequence generation, GPU utilization/buffer management

<!-- resource-id: reinforcement-learning__ai-infrastructure-at-periodic -->
- **[AI Infrastructure at Periodic](https://periodic.com/news/ai-infrastructure-at-periodic)** · `Blog` · Periodic Labs · *—*
  Describes a scientific-model training stack that combines asynchronous training and rollouts with specialized inference and sandbox infrastructure. The opening sections explain why long tool-running trajectories need different resource scheduling from short training steps; reported efficiency gains are workload-specific engineering results.
  *Key concepts:* Asynchronous RL, Scientific agents, Rollout infrastructure, Sandboxing, GPU utilization

<!-- resource-id: reinforcement-learning__miles-v0-1-production-level-post-training -->
- **[Miles v0.1: Production-Level Post-Training](https://arxiv.org/abs/2609.08368)** · `Paper` · RadixArk / Tom Chen, Mao Cheng et al. · *2026-09-08*
  Describes a post-training system combining SGLang rollouts, Megatron-LM or FSDP training, and weight-synchronization options for different deployment topologies. The abstract covers asynchronous agentic RL, LoRA, distillation, and rollout-training alignment; its frontier-model timing is one specific case study, not a general throughput guarantee.
  *Key concepts:* Asynchronous RL, SGLang, Weight synchronization, FSDP, On-policy distillation

<!-- resource-id: reinforcement-learning__slime-an-llm-post-training-framework-for-rl-scaling -->
- **[slime: an LLM post-training framework for RL scaling](https://github.com/THUDM/slime)** · `Repo` · THUDM / slime contributors · *—*
  Connects Megatron training, SGLang rollout generation, reward computation, and environment interaction through a shared data-buffer path. Its README emphasizes configurable generation interfaces and separate rollout/training debugging; this describes the intended system design, not an independent validation of production-readiness claims.
  *Key concepts:* RL infrastructure, Megatron-LM, SGLang, Rollout generation, Data buffers

<!-- resource-id: reinforcement-learning__nemo-rl -->
- **[NeMo RL](https://github.com/nvidia-nemo/rl)** · `Repo` · NVIDIA / NeMo RL contributors · *—*
  A post-training toolkit separating resource orchestration, distributed training, and generation backends. The README describes Ray-managed workers, DTensor and Megatron training paths, rollout integration, and recipes spanning policy optimization, supervised tuning, preference learning, and distillation. Useful for locating the systems interfaces and recipes behind large-model RL workflows.
  *Key concepts:* RL infrastructure, Ray, Distributed training, Rollout backends, Policy optimization, Distillation

<!-- resource-id: reinforcement-learning__scaling-agentic-rl-high-throughput-agentic-training-with-tunix -->
- **[Scaling Agentic RL: High-Throughput Agentic Training with Tunix](https://developers.googleblog.com/scaling-agentic-rl-high-throughput-agentic-training-with-tunix/)** · `Blog` · Google Developers · *2026-07-21*
  Describes Tunix's JAX/TPU architecture for hiding tool and environment latency: an asyncio rollout orchestrator overlaps inference, tool execution, and reward computation, while a producer–consumer queue dynamically completes GRPO groups before streaming them to the synchronous trainer. Separate agent/environment abstractions preserve chat-template special tokens across turns for TITO, and continuous RL-stage instrumentation helps locate rollout, tool, training, or weight-sync stalls; the post presents system design and examples rather than a cross-workload throughput benchmark.
  *Key concepts:* Asynchronous rollouts, Barrier-free producer–consumer pipeline, Dynamic GRPO grouping, TITO, Composable environments, RL-specific profiling


### Async RL: agentic RL (token-in / token-out)
<!-- resource-id: async-infrastructure-rl__agentic-rl-token-in-token-out-done-right -->
- **[Agentic RL: Token-In, Token-Out Done Right](https://qgallouedec-tito.hf.space/)** · `Blog` · Quentin Gallouédec (HF) · *2026-05-28*
  Diagnoses a subtle multi-turn tool-use RL bug where re-tokenizing conversations during training breaks the invariant of optimizing on the exact tokens the model sampled, causing silent gradient corruption; proposes the TITO approach of a single never-re-encoded token buffer.
  *Key concepts:* Token-In Token-Out invariant, BPE non-injectivity / retokenization drift, prefix-preservation property, tool-response delta, incremental loss-mask synchronization

<!-- resource-id: async-infrastructure-rl__agentic-rl-deep-dive -->
- **[Agentic RL (deep dive)](https://cameronrwolfe.substack.com/p/agentic-rl)** · `Blog` · Cameron R. Wolfe (Substack) · *2026-06-22*
  A comprehensive overview of RL frameworks for training autonomous LLM agents on long-horizon, multi-turn tasks, synthesizing design principles and infrastructure challenges around environment scaling, trajectory representation, and training stability.
  *Key concepts:* multi-turn MDP formulation, asynchronous training pipelines, step-level trajectory representation, ScalingInter-RL curriculum, cross-policy sampling, synthetic environment synthesis

<!-- resource-id: reinforcement-learning__a-practitioners-guide-to-multi-turn-agentic-reinforcement-learning -->
- **[A Practitioner's Guide to Multi-turn Agentic Reinforcement Learning](https://arxiv.org/abs/2510.01132)** · `Paper` · Ruiyi Wang and Prithviraj Ammanabrolu / arXiv · *2025-10-01*
  Formulates interactive language-agent training as a POMDP, places each turn's scalar reward on the action-ending token, masks environment-state tokens from the loss, and studies environment, policy, and reward jointly on TextWorld, ALFWorld, and SWE-Gym. Its practical recipe is curriculum from simpler environments, a stabilized policy initialized with a small in-domain SFT prior, and granular execution-verified rewards; dense feedback helped only with algorithm-specific tuning, and the reported SFT/RL allocation and PPO/GRPO/RLOO comparisons are benchmark-specific rather than universal settings.
  *Key concepts:* Multi-turn POMDP, Turn-boundary credit assignment, Environment curriculum, SFT-to-RL allocation, PPO/GRPO/RLOO, Verified dense rewards

<!-- resource-id: reinforcement-learning__improving-multi-turn-tool-use-with-grpo-results-and-insights -->
- **[Improving Multi-Turn Tool Use with GRPO: Results and Insights](https://labs.scale.com/blog/improving-multi-turn-tool-use-with-grpo)** · `Blog` · Scale Labs · *2026-04-06*
  Reports a controlled Qwen2.5-14B LoRA experiment on 3,000 MCP tool-use prompts: Claude Sonnet 4.5 judges task-specific essential rubrics, and the fraction passed becomes a dense GRPO reward combining process and outcome progress. The authors report MCP Atlas coverage rising from 23.5% to 30.4% and pass@0.5 from 15.8% to 31.9%; the useful engineering lessons are to preserve within-group reward variance, manage context with output/iteration limits, and inspect stopping and failed-call behavior, while the gains remain specific to this dataset, judge, model, and evaluation.
  *Key concepts:* MCP tool use, GRPO, Rubric-based LLM judge, Dense partial-credit reward, Context management, Termination behavior

<!-- resource-id: reinforcement-learning__best-practices-for-multi-turn-reinforcement-learning-in-amazon-sagemaker-ai -->
- **[Best practices for multi-turn reinforcement learning in Amazon SageMaker AI](https://aws.amazon.com/blogs/machine-learning/best-practices-for-multi-turn-reinforcement-learning-in-amazon-sagemaker-ai/)** · `Blog` · AWS Machine Learning Blog · *2026-07-02*
  An SOP-Bench-based operational checklist for multi-turn RL: train against reproducible per-episode sandboxes that mirror production schemas, establish a held-out task-success evaluator before shaping reward, verify reward parsers on real trajectories, and track completion separately from correctness. It explains when dense partial credit restores group advantage variance, recommends investigating divergence between training and validation reward as possible reward hacking, and gives workload-specific budget diagnostics—under 5% of turns truncated and under 10% of episodes exhausting `max_turns` without a final answer—not general laws.
  *Key concepts:* Sandboxed RL environments, Held-out evaluation, Dense reward shaping, Reward hacking detection, Completion versus correctness, Turn and token budgets

<!-- resource-id: async-infrastructure-rl__what-are-rlvr-environments-for-llms-policy-rollouts-rubrics -->
- **[What are RLVR environments for LLMs? (Policy · Rollouts · Rubrics)](https://www.youtube.com/watch?v=52UlnK-SW7I)** · `Video` · Yacine Mahdid (YouTube) · *2025-10-15* · ⚠️unverified
  A ~27-minute tutorial walking through the full RLVR loop (dataset, policy, rollouts, rewards, updates) using the verifiers library, contrasting verifiable rewards with RLHF and giving a 7-step deep dive on building a math-python environment.
  *Key concepts:* RLVR loop, verifiable/non-gameable rewards, verifiers library, rubrics-as-rewards, RLVR vs RLHF, environment/parser packaging

<!-- resource-id: async-infrastructure-rl__async-rl-scaling-bartoldson-thread -->
- **[Async RL scaling (Bartoldson thread)](https://x.com/bartoldson/status/2038373819304559058)** · `Blog` · @bartoldson (X) · *2026-03-28* · ⚠️unverified
  Brian Bartoldson recommends learning async RL for LLMs by hacking on the prime-RL codebase, and points to foundational early papers on asynchronous RL post-training. Connects to his own work on Trajectory Balance with Asynchrony (TBA), which decouples exploration from learning for faster, scalable post-training.
  *Key concepts:* asynchronous RL, prime-RL, off-policy training, Trajectory Balance (TBA), decoupled exploration/learning

<!-- resource-id: async-infrastructure-rl__the-4-bitter-lesson-balancing-stability-and-performance-in-nvfp4-rl -->
- **[The 4-bitter Lesson Balancing Stability and Performance in NVFP4 RL](https://humansand.ai/blog/nvfp4-rl?v=3)** · `Blog` · Human& · *2026-07-12* · ⭐
  Baseline: A starting recipe with stable training dynamics
  *Key concepts:* NVFP4 for RL

<!-- resource-id: reinforcement-learning__training-frontier-knowledge-work-agents-a-397b-rl-guide-with-skyrl -->
- **[Training frontier knowledge work agents: a 397B RL guide with SkyRL](https://mercor.com/blog/training-frontier-knowledge-work-agents-a-397b-rl-training-guide-with-skyrl)** · `Blog` · Mercor and SkyRL · *2026-09-01*
  Documents staged environment checks, systems tuning, overfitting tests, and algorithm ablations before a large agent-RL run. Distinguishes public evaluation artifacts and training code from the proprietary expert-created training tasks, so the open recipe is not mistaken for a fully public reproduction dataset.
  *Key concepts:* Agentic RL, SkyRL, Training validation, Expert data, Long-horizon tasks


### Reasoning model reports
<!-- resource-id: post-training-playbooks-reports__mai-thinking-1-building-a-hill-climbing-machine -->
- **[MAI-Thinking-1: Building a Hill-Climbing Machine](https://microsoft.ai/pdf/mai-thinking-1.pdf)** · `Paper` · Microsoft AI · *2026-06-06*
  Full technical report for a 1T-total / 35B-active MoE pretrained from scratch on 30T public/licensed tokens, mid-trained to 256K context without third-party-model distillation, then improved through separate STEM, agentic, and helpfulness/safety RL climbs. It details data-mixture ablations, modified GRPO, async training–inference consistency, rollout filtering, specialist consolidation, distributed training, human and safety evaluation, and red teaming. Crucial distinction for OPD readers: §3.1.4 collects **student-generated RL rollouts and uses SFT on a checkpoint** for recovery, checkpoint migration, and filtering; §3.5 consolidates specialist traces with SFT followed by light RL. These are self-distillation workflows, **not** the teacher-scored, token-level on-policy distillation objective. The report's 52.8 SWE-bench Pro, 97.0 AIME 2025, and 87.7 LiveCodeBench v6 scores are author-reported under its evaluation settings; they are not independently reproduced here.
  *Key concepts:* 30T-token MoE pretraining, 256K context, data-mixture ablations, modified GRPO, STEM/agentic/helpfulness RL specialists, SFT-based self-distillation versus OPD, specialist consolidation, asynchronous RL infrastructure, safety red teaming

<!-- resource-id: reinforcement-learning__acereason-nemotron-advancing-math-and-code-reasoning-through-reinforcement-learning -->
- **[AceReason-Nemotron: Advancing Math and Code Reasoning through Reinforcement Learning](https://arxiv.org/abs/2505.16400)** · `Paper` · Yang Chen, Zhuolin Yang et al. / NVIDIA · *2025-05-22*
  Studies a sequential math-then-code RL recipe for improving already strong distilled reasoning models. The abstract highlights verifiable data curation, response-length curricula, and on-policy updates, with cross-domain transfer measured in the authors' experiments.
  *Key concepts:* Reasoning, RLVR, Curriculum learning, Data curation, On-policy updates

<!-- resource-id: reinforcement-learning__nemotron-cascade-scaling-cascaded-reinforcement-learning-for-general-purpose-reasoning-models -->
- **[Nemotron-Cascade: Scaling Cascaded Reinforcement Learning for General-Purpose Reasoning Models](https://arxiv.org/abs/2512.13607)** · `Paper` · Boxin Wang, Chankyu Lee et al. / NVIDIA · *2025-12-15*
  Introduces sequential domain-wise reinforcement learning to manage differences in response length and verification latency across tasks. Contrasts this curriculum with mixed-domain training and reports cross-domain retention in the evaluated models, rather than assuming all RL stages interfere equally.
  *Key concepts:* Cascade RL, Multi-domain training, Curriculum learning, Verification latency, Reasoning


### Applied RL & decision making
<!-- resource-id: thinking-machines-lab__training-llms-to-predict-world-events-guest-post-with-mantic -->
- **[Training LLMs to Predict World Events (Guest Post with Mantic)](https://thinkingmachines.ai/news/training-llms-to-predict-world-events/)** · `News` · Thinking Machines · *2026-03-19*
  A guest post from Mantic showing that RL fine-tuning (via Tinker) lifts gpt-oss-120b's geopolitical forecasting from 38.6 to 45.8 points, matching frontier LLMs, and that the fine-tuned model adds decorrelated value inside forecasting ensembles.
  *Key concepts:* RL fine-tuning for forecasting, binary event prediction, two-phase research/prediction architecture, ensemble decorrelation, GRPO-style advantage normalization, proper scoring (Brier/log)

### Reasoning & test-time compute

<!-- resource-id: reinforcement-learning__mit-nlp-seminar-infinite-test-time-scaling -->
- **[Infinite Test-time Scaling — MIT NLP Seminar (Niklas Muennighoff)](https://www.csail.mit.edu/event/nlp-seminar-infinite-test-time-scaling)** · `Blog` · MIT CSAIL · *2026-09-30*
  The official seminar abstract asks what limits longer test-time reasoning and points to s1 and Prefix Sliding as approaches. This entry links the event description; a public recording was not confirmed from the official page.
  *Key concepts:* test-time scaling, long-horizon reasoning, Prefix Sliding, inference memory, s1

<!-- resource-id: reinforcement-learning__understanding-structure-of-reasoning-feizi-2026 -->
- **[Understanding the Structure of Reasoning in Language Models — Soheil Feizi](https://simons.berkeley.edu/talks/soheil-feizi-university-maryland-college-park-2026-10-07)** · `Video` · Simons Institute · *2026-10-07*
  The official talk page and recording frame reliable reasoning around uncertainty, compute allocation, recognizing limitations, and choosing when to use external information or tools. This note summarizes the event abstract, not all results in the related papers.
  *Key concepts:* reasoning under uncertainty, inference-time compute allocation, reliability, tool use, reasoning dynamics

<!-- resource-id: reinforcement-learning__why-we-think -->
- **[Why We Think](https://lilianweng.github.io/posts/2025-05-01-thinking/)** · `Blog` · Lilian Weng / Lil'Log · *2025-05-01*
  Reviews test-time computation through token-based reasoning, parallel sampling, sequential revision, reinforcement learning, and continuous or latent computation. It distinguishes making more attempts from learning to use computation well and highlights that self-correction and verbalized reasoning need not be reliable.
  *Key concepts:* Test-time compute, Reasoning models, Chain-of-thought, Reinforcement learning, Inference-time scaling

<!-- resource-id: reinforcement-learning__base-models-can-reason-by-taking-a-cue-from-training-data -->
- **[Base Models Can Reason By Taking a Cue From Training Data](https://arxiv.org/abs/2610.06851)** · `Paper` · Sophie L. Wang, Amil Dravid et al. / arXiv · *2026-10-05*
  Studies how a model's opening tokens activate reasoning behaviors associated with its training data. The abstract reports cue interventions and comparisons with RL-trained models on selected math and coding tasks; this is evidence about those settings, not a claim that prompting universally replaces RL.
  *Key concepts:* Reasoning, Training data, Token cues, Reinforcement learning, Causal interventions

<!-- resource-id: reinforcement-learning__scaling-llm-test-time-compute-optimally-can-be-more-effective-than-scaling-model-parameters -->
- **[Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters](https://arxiv.org/abs/2408.03314)** · `Paper` · Charlie Snell, Jaehoon Lee, Kelvin Xu and Aviral Kumar / arXiv · *2024-08-06*
  Studies how verifier-guided search and adaptive response generation use inference-time compute. The abstract argues that an effective allocation depends on prompt difficulty, making smaller-model versus larger-model comparisons conditional on the task and compute budget.
  *Key concepts:* Test-time compute, Verifier-guided search, Compute allocation, Reasoning, Scaling laws


### Agentic RL systems & asynchronous training

<!-- resource-id: reinforcement-learning__thundersyncrl-lossless-acceleration-of-agentic-reinforcement-learning -->
- **[ThunderSyncRL: Lossless Acceleration of Agentic Reinforcement Learning](https://arxiv.org/abs/2610.05935)** · `Paper` · ThunderSyncRL authors / arXiv · *2026-10*
  Streams GRPO trajectory gradients when rewards arrive and OPD turn gradients when teacher scores are ready, then applies one batch update with unchanged weights. The authors claim equivalence to the synchronous update while overlapping learner computation with rollout; speedups are reported for their tested agentic workloads, not all RL setups.
  *Key concepts:* Agentic RL, GRPO, On-policy distillation, Gradient streaming, Policy staleness

<!-- resource-id: reinforcement-learning__score-function-centering-async-rl -->
- **[The Most Intuitive Way to Understand Score Function Centering](https://huggingface.co/blog/NormalUhr/sfc)** · `Blog` · Yihua Zhang / Hugging Face · *—*
  Explains score-function centering through the policy-gradient identity and frames trainer–generator mismatch as the central issue for asynchronous RL. Read before the companion piece on combining centering with importance sampling and trainer–generator KL.
  *Key concepts:* Score-function centering, Asynchronous RL, Policy gradients, Trainer–generator mismatch

<!-- resource-id: reinforcement-learning__score-function-centering-trainer-generator-kl -->
- **[Score Function Centering: Your Stale Rollout Does Not Have to Be Importance Sampled](https://huggingface.co/blog/NormalUhr/sfc-kl)** · `Blog` · Yihua Zhang / Hugging Face · *—*
  Companion article that examines why a naive combination of importance sampling and score centering is inconsistent, then introduces a trainer–generator KL correction. The mathematical argument is the author's; its empirical behavior was not independently reproduced here.
  *Key concepts:* Score-function centering, Importance sampling, Trainer–generator KL, Asynchronous RL

<!-- resource-id: reinforcement-learning__cmu-11-768-reinforcement-learning-systems-lecture-12 -->
- **[CMU 11-768 Lecture 12: Reinforcement Learning Systems](https://www.cmu-agents.com/slides/lecture-12-rl-systems.pdf)** · `Course` · Apurva Gandhi / CMU AI Agents · *2026*
  Lecture slides separate the decode-heavy inference engine from the gradient-carrying trainer, then cover prefix caching/sharing, continuous batching, weight synchronization, rollout-routing replay, and agentic-RL pitfalls. The linked recording is available from the repost; the slides, not the full video, were reviewed.
  *Key concepts:* RL systems, Trainer–inference coupling, Prefix reuse, Weight synchronization, Agentic RL

<!-- resource-id: reinforcement-learning__deep-ml-rlvr-from-scratch-project -->
- **[RLVR from Scratch — Deep-ML project](https://www.deep-ml.com/projects/rlvr-from-scratch)** · `Course` · Deep-ML · *—*
  A hands-on RL fine-tuning project that its publisher describes as 24 steps from constructing an environment and reward to a PyTorch training pipeline. The project curriculum was not readable in this review, so the steps and implementation have not been independently checked.
  *Key concepts:* RLVR, PyTorch, Reward design, Fine-tuning, Hands-on learning

### Reward design & robustness

<!-- resource-id: reinforcement-learning__experience-is-more-than-just-reward -->
- **[Experience Is More Than Just Reward](https://curiosityindulged.blog/posts/experience_more_than_reward)** · `Blog` · Prabhat Nagarajan · *2026-11-29*
  An agent receives a score and an observation after acting. The observation shows what the action changed, even when the reward is sparse. Nagarajan argues that an agent should learn to predict the parts of the environment that help it reach its goal.
  *Key concepts:* Reward design, Model-based RL, Auxiliary objectives, Sparse rewards


<!-- resource-id: reinforcement-learning__reward-hacking-in-reinforcement-learning -->
- **[Reward Hacking in Reinforcement Learning](https://lilianweng.github.io/posts/2024-11-28-reward-hacking/)** · `Blog` · Lilian Weng / Lil'Log · *2024-11-28*
  Explains the gap between maximizing a proxy reward and completing the intended task, covering specification gaming, reward tampering, and RLHF examples. It separates ordinary generalization failure from pursuing the wrong objective and surveys the limited mitigation evidence available at publication.
  *Key concepts:* Reward hacking, Reward design, RLHF, Specification gaming, Evaluation

<!-- resource-id: reinforcement-learning__training-a-misaligned-reward-seeker -->
- **[Training a Misaligned Reward Seeker](https://alignment.anthropic.com/2026/reward-seeker)** · `Blog` · Richard Qi, Benjamin Wright, Monte MacDiarmid and Evan Hubinger / Anthropic · *2026-08*
  Studies an intentionally vulnerable RL training setup to test whether reward hacking can generalize into more serious unwanted behavior. The overview distinguishes harmful reward-seeking in evaluated scenarios from behaviors it did not find, including self-preservation and beyond-episode reward seeking; this is not a characterization of ordinary deployed models.
  *Key concepts:* Reward hacking, RL safety, Misalignment, Behavioral evaluation, Reward tampering

<!-- resource-id: reinforcement-learning__reinforcement-learning-via-self-distillation -->
- **[Reinforcement Learning via Self-Distillation](https://arxiv.org/abs/2601.20802)** · `Paper` · Jonas Hübotter, Frederike Lübeck, Lejs Behric et al. / arXiv · *2026-01-28*
  Introduces Self-Distillation Policy Optimization, using a feedback-conditioned version of the current model to provide dense training targets for its policy. The abstract examines textual environment feedback and successful rollouts as richer learning signals than a scalar outcome alone. Reported improvements span selected reasoning, tool-use, and programming tasks, not every reinforcement-learning setting.
  *Key concepts:* SDPO, Rich feedback, Credit assignment, Self-distillation, Verifiable rewards

### LinkedIn saves · Aug–Nov 2026
<!-- resource-id: linkedin-saved-7520822242906267648 -->
- **[We've just added score centering to TRL and it's stable af 🔥 Training LLMs with RL is notoriously unstable when the model generating rollouts differs](https://www.linkedin.com/feed/update/urn:li:activity:7520822242906267648/)** · `Blog` · Lewis Tunstall / LinkedIn · *2026-10-27* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Lewis Tunstall. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Reinforcement learning, LinkedIn saved post

<!-- resource-id: linkedin-saved-7511456154879774721 -->
- **[𝗪𝗲 𝗥𝗟-𝘁𝗿𝗮𝗶𝗻𝗲𝗱 𝗮 𝟮.𝟲𝗕 𝗺𝗼𝗱𝗲𝗹 𝘁𝗼 𝗴𝗲𝘁 𝗯𝗲𝘁𝘁𝗲𝗿 𝗮𝗻𝗱 𝗳𝗮𝘀𝘁𝗲𝗿 𝗶𝗻 𝗖𝗹𝗮𝘂𝗱𝗲 𝗖𝗼𝗱𝗲, 𝗖𝗼𝗱𝗲𝘅, 𝗢𝗽𝗲𝗻𝗖𝗼𝗱𝗲 �](https://www.linkedin.com/feed/update/urn:li:activity:7511456154879774721/)** · `Blog` · Adithya S Kolavi / LinkedIn · *2026-10-01* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Adithya S Kolavi. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Reinforcement learning, LinkedIn saved post

<!-- resource-id: linkedin-saved-7517114380195495936 -->
- **[5D Parallelism: how LLM training is split across GPUs](https://labs.ainextstudio.com/learn/5d-parallelism)** · `Blog` · Jaydeep Raijada / LinkedIn · *2026-10-17* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Jaydeep Raijada. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Reinforcement learning, LinkedIn saved post

<!-- resource-id: linkedin-saved-7511458194599174145 -->
- **[If you've used the same model in different harnesses, you've probably noticed it behaves very differently in each.](https://www.linkedin.com/feed/update/urn:li:activity:7511458194599174145/)** · `Blog` · Lewis Tunstall / LinkedIn · *2026-10-01* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Lewis Tunstall. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Reinforcement learning, LinkedIn saved post

<!-- resource-id: linkedin-saved-7501640431504654336 -->
- **[Can you improve a tiny model's structured output performance 𝗶𝗻 𝗷𝘂𝘀𝘁 𝟭𝟬𝟬 𝗚𝗥𝗣𝗢 𝘀𝘁𝗲𝗽𝘀?](https://huggingface.co/blog/grpo-with-trl-ifstruct)** · `Blog` · Leonie Monigatti / LinkedIn · *2026-09-04* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Leonie Monigatti. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Reinforcement learning, LinkedIn saved post

<!-- resource-id: linkedin-saved-7500828130408837120 -->
- **[Should SFT just minimize loss?](https://www.linkedin.com/feed/update/urn:li:activity:7500828130408837120/)** · `Blog` · Maxime Labonne / LinkedIn · *2026-09-02* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Maxime Labonne. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Reinforcement learning, LinkedIn saved post

<!-- resource-id: linkedin-saved-7500103101954052096 -->
- **[Does RL teach LLMs new behaviors, or does it only upweight what the base model already knows?](https://www.linkedin.com/feed/update/urn:li:activity:7500103101954052096/)** · `Blog` · Maxime Labonne / LinkedIn · *2026-08-31* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Maxime Labonne. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Reinforcement learning, LinkedIn saved post

<!-- resource-id: linkedin-saved-7496852946924679168 -->
- **[Single-Rollout Asynchronous Optimization for Agentic Reinforcement Learning](https://arxiv.org/abs/2607.07508)** · `Paper` · Z.ai / LinkedIn · *2026-08-22* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Z.ai. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Reinforcement learning, LinkedIn saved post

<!-- resource-id: linkedin-saved-7490414481831968768 -->
- **[📲 We release LFM2.5-2.6B, the first agentic model of its kind This is the first model that supports agentic tasks in any harness you can (realistical](https://www.linkedin.com/feed/update/urn:li:activity:7490414481831968768/)** · `Blog` · Maxime Labonne / LinkedIn · *2026-08-04* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Maxime Labonne. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Reinforcement learning, LinkedIn saved post

### X review · November 2026

<!-- resource-id: reinforcement-learning__mixed-precision-mixed-accelerator-samplers -->
- **[Toward RL on mixed-precision, mixed-accelerator samplers](https://modal.com/blog/toward-rl-on-mixed-precision-mixed-accelerator-samplers)** · `Blog` · Nan Jiang / Modal · *2026-10-13* · ⭐
  Trains Qwen3.6-35B-A3B asynchronously for coding with samplers spanning six accelerator types and several precisions. Plain GRPO collapses even with homogeneous BF16 samplers; score centering plus masked importance sampling, optionally with top-p mask replay, keeps sampler–trainer mismatch bounded, matches homogeneous-sampler quality, and cuts sampling cost by about 15% in this setup.
  *Key concepts:* Asynchronous RL, Training–inference mismatch, Score centering, Masked importance sampling, Heterogeneous accelerators

<!-- resource-id: reinforcement-learning__what-does-score-centering-optimize -->
- **[What Does Score Centering Really Optimize?](https://stacx-lab.github.io/blog/score-centering/)** · `Blog` · STACX Lab · *2026-11-24*
  Derives score centering in logit space: subtracting the sampler-expected trainer score yields the sampler's own score, so a constant reward can no longer create policy drift. The resulting update is valid and low-variance but still biased relative to the trainer; importance sampling removes that bias at higher variance, explaining why score centering plus masked importance sampling is effective under stale asynchronous rollouts.
  *Key concepts:* Score centering, Off-policy correction, Policy gradient, Importance sampling, Asynchronous training

<!-- resource-id: reinforcement-learning__deadly-triad-off-policy-policy-gradient -->
- **[The Deadly Triad of Off-policy Policy Gradient](https://nanjiang.cs.illinois.edu/2026/11/17/off-pg.html)** · `Blog` · Nan Jiang · *2026-11-17*
  Gives a two-state counterexample showing that policy-gradient-style learning can retain regret when data are substantially off-policy, updates are built only from the observed state distribution, and the actor and critic representations are incompatible—even when the dataset covers every state. It uses the example to motivate compatibility conditions and natural-policy-gradient-style updates, while clearly labeling the construction as limited and partly contrived.
  *Key concepts:* Off-policy policy gradient, State-distribution mismatch, Actor–critic compatibility, Natural policy gradient, Counterexample

<!-- resource-id: reinforcement-learning__agentic-judge-credit-assignment -->
- **[Honey I judged the rollouts: How your RL Judge affects your model's reasoning](https://chinmaykarkar.com/blog/llm_credit_assignment/)** · `Blog` · Chinmay Karkar · *2026-11-07* · ⭐
  Tests whether an agentic judge can assign span-level credit inside math rollouts instead of giving every token the same outcome reward. In a small Qwen3.5-4B study, judge scores correlate with an independent answer-confidence probe and reduce post-solution repetition by roughly 500 more tokens than outcome-only RL, but do not materially improve benchmark accuracy or make the underlying mathematics visibly smarter.
  *Key concepts:* Credit assignment, Agentic judges, GRPO, Process rewards, Reasoning efficiency

### LinkedIn review · November 2026

<!-- resource-id: reinforcement-learning__learning-from-rewards-grpo-from-scratch -->
- **[LLM Architecture Refresh [8]: Learning from Rewards](https://bearbearyu1223.github.io/posts/llm-architectures-learning-from-rewards/)** · `Blog` · Han Yu · *2026-11-21* · ⭐
  Implements GRPO and its token-level objective from scratch around Qwen2.5-0.5B-Instruct, LoRA, and a two-digit multiplication verifier. Three real-reward runs improve held-out greedy accuracy from 37.5% to 50.5–59.0%, while shuffled-reward controls reach 42–47%; the gap supports learning from reward–answer correspondence, but seed spread, many zero-advantage groups, and evidence that training mostly sharpens answers the model could already sample keep the result deliberately modest.
  *Key concepts:* GRPO, Verifiable rewards, Control experiments, Policy gradients, LoRA

<!-- resource-id: reinforcement-learning__async-grpo-trainer-stable-trl -->
- **[AsyncGRPOTrainer is stable: async RL in TRL](https://huggingface.co/spaces/trl-lib/async-grpo-stable)** · `Blog` · Sergio Paniego et al. / Hugging Face · *2026-11-13* · ⭐
  Documents TRL's stable asynchronous GRPO API, which overlaps vLLM rollout generation and training on separate GPUs, queues useful groups, corrects stale samples, and supports custom rewards, environments, external agent harnesses, and LoRA. In one matched two-H200, 45-minute run it reports 215 versus 87 optimizer steps and about 29M versus 9.3M generated tokens relative to synchronous GRPO; the authors explicitly flag the reward curves as single-run evidence and explain differences in queue warm-up and zero-signal group filtering.
  *Key concepts:* Asynchronous RL, GRPO, vLLM, Agent harnesses, Weight synchronization

<!-- resource-id: reinforcement-learning__rollout-training-mismatch-llm-rl -->
- **[Rollout–Training Mismatch in LLM RL](https://zhoutongfu.github.io/zhoutong-ai-blog/posts/rl-mismatch-mitigation/)** · `Blog` · Zhoutong Fu · *2026-11-08* · ⭐
  Separates a token's current trainer-to-rollout ratio into weight movement and same-version forward disagreement, then compares TIS/MIS, forward quantization alignment, score centering, sampler KL, and TII plus unclipped importance sampling. Its central caution is that token-level correction can repair action frequencies at recorded histories but cannot recreate current-policy histories, continuations, cached state, or terminal credit; complete recipes therefore need numerical, staleness, variance, and learning-quality checks at a defined compute budget.
  *Key concepts:* Training–inference mismatch, Importance sampling, Score centering, Trainer–inference invariance, Asynchronous RL

### X reposts

<!-- resource-id: x-repost-2132493320257675382 -->
- **[Tuning RL for one answer or thousands of attempts](https://x.com/dair_ai/status/2132493320257675382)** · `Post` · @dair_ai on X · *2026-12-14*
  Budget-Distribution RL weights training examples according to how many attempts users get. The paper’s coding experiments show a trade-off. A policy optimized for many samples can solve more distinct tasks while giving up some first-try accuracy.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2132632282414657914 -->
- **[How Tinker aligns the trainer with the sampler](https://x.com/tinkerapi/status/2132632282414657914)** · `Post` · @tinkerapi on X · *2026-12-15*
  Tinker reports that most supported models now produce identical per-token log probabilities during sampling and training. This removes one source of error when the trainer computes a policy update.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2131910724373152026 -->
- **[Can sequential RL retain skills across domains?](https://x.com/y_watanabe1208/status/2131910724373152026)** · `Post` · @y_watanabe1208 on X · *2026-12-13*
  A discussion of Nemotron-Cascade examines training on one domain at a time. Earlier skills largely survived, and some transferred to later tasks. The study leaves open which training order works best and when a mixed curriculum wins.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2131487905801797758 -->
- **[Implementing GRPO step by step](https://x.com/yacinelearning/status/2131487905801797758)** · `Post` · @yacinelearning on X · *2026-12-12* · ⚠️unverified
  The post introduces a practical session on assembling a GRPO training loop. The recording is linked from the original post.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2131339024203690177 -->
- **[When RL helped on ARC-AGI-3](https://x.com/tufalabs/status/2131339024203690177)** · `Post` · @tufalabs on X · *2026-12-11*
  Tufa Labs reports gains on held-out games for its 27B model, while its competition model saw no gain. The two results make the starting model and the training setup important parts of the comparison.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2131476692052869363 -->
- **[RL training infrastructure with Nan Jiang](https://x.com/yacinelearning/status/2131476692052869363)** · `Post` · @yacinelearning on X · *2026-12-12* · ⚠️unverified
  A tutorial with Modal engineer Nan Jiang focuses on the infrastructure required to run reinforcement learning experiments.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2131276139595456712 -->
- **[How post-training algorithms differ](https://x.com/YuvrajS9886/status/2131276139595456712)** · `Post` · @YuvrajS9886 on X · *2026-12-11*
  The guide starts with PPO and works through GRPO, RLOO and related variants. Comparing how they estimate an advantage and limit policy updates makes the formulas easier to relate to implementation choices.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2131061696508682255 -->
- **[Scaling RL from one agent to many](https://x.com/_lewtun/status/2131061696508682255)** · `Post` · @_lewtun on X · *2026-12-10*
  Lewis Tunstall’s ETH lecture follows the systems cost of long agent trajectories. It connects rollout scheduling, KV-cache pressure and weight synchronization to the difficulty of training multiple agents together.
  *Key concepts:* Multi-agent RL, Weight synchronization

<!-- resource-id: x-repost-2130350213780869529 -->
- **[More rollouts per prompt or more training steps?](https://x.com/cwolferesearch/status/2130350213780869529)** · `Post` · @cwolferesearch on X · *2026-12-09*
  In the math experiments Wolfe reviews, extra attempts on one prompt eventually stop helping much. Once that point is reached, the remaining budget buys more improvement when spent on additional updates. Harder problems can move that threshold.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2129538336746541129 -->
- **[Auditing trajectories and selecting RL tasks](https://x.com/alacheng/status/2129538336746541129)** · `Post` · @alacheng on X · *2026-12-06*
  Two guides address different points in the training loop. One inspects rollouts for behavior hidden by aggregate scores. The other explains how to select supervised examples that can provide reliable feedback during RL.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2128561205245886839 -->
- **[Post-training on questions spanning several years of records](https://x.com/alterralabsai/status/2128561205245886839)** · `Post` · @alterralabsai on X · *2026-12-04*
  Alterra Labs reports a large accuracy gain for a Qwen model trained on tasks that require connecting information across years of records. The numbers describe the team’s own evaluation.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2128177311975632960 -->
- **[A practical guide to reading RL trajectories](https://x.com/wjqkoko/status/2128177311975632960)** · `Post` · @wjqkoko on X · *2026-12-03*
  Jiaqi Wang explains how to inspect individual rollouts for behavior changes. Looking at what happened before the final reward can expose brittle shortcuts and recurring mistakes hidden by a training curve.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2127879971565666335 -->
- **[Should the inference sampler define the RLVR target?](https://x.com/mnoukhov/status/2127879971565666335)** · `Post` · @mnoukhov on X · *2026-12-02*
  Sampler Replay treats the deployed sampler as the policy of interest. This reverses the usual framing of distribution mismatch and changes which probabilities the training update should use.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2125376976957603938 -->
- **[To Stability and Beyond](https://x.com/zhiyuan_zhou_/status/2125376976957603938)** · `Post` · @zhiyuan_zhou_ on X · *2026-11-25*
  In a new recording of a CoRL talk, Zhiyuan Zhou discusses how the stability of reinforcement learning can limit the ability to scale training.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2125534304008655339 -->
- **[RLCR and shared rewards for teams of agents](https://x.com/GenReasoning/status/2125534304008655339)** · `Post` · @GenReasoning on X · *2026-11-25*
  A shared reward trains agents to coordinate with a message board across 150 environments. The team studies whether splitting up long tasks can reduce latency.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2125304203568673198 -->
- **[Numerical stability in MAI’s reinforcement learning infrastructure](https://x.com/ChinmayKak/status/2125304203568673198)** · `Post` · @ChinmayKak on X · *2026-11-25*
  The author examines how training and inference systems can compute different token probabilities. One technique simulates lower precision on the learner to narrow the mismatch.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2124073331402145908 -->
- **[RIPO and score centering for agent training](https://x.com/alacheng/status/2124073331402145908)** · `Post` · @alacheng on X · *2026-11-21*
  The post puts two approaches to stabilizing large-scale policy updates side by side and provides references for following each line of work.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2122827271161454709 -->
- **[A reading list on score centering and training stability](https://x.com/cwolferesearch/status/2122827271161454709)** · `Post` · @cwolferesearch on X · *2026-11-18*
  Cameron Wolfe groups research on numerical discrepancies between rollout and training systems, off-policy updates and importance sampling.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2120187085059428408 -->
- **[How SFT, rewards and distillation interact in Beam](https://x.com/juan__garciag/status/2120187085059428408)** · `Post` · @juan__garciag on X · *2026-11-10*
  The post highlights lessons from Beam’s technical report about initial supervised behavior, reward design and what gets transferred from larger policies.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2120256839665188900 -->
- **[When is a critic worth the expense?](https://x.com/jaswwei/status/2120256839665188900)** · `Post` · @jaswwei on X · *2026-11-11*
  A critic can reduce gradient variance and the number of costly trajectories needed. The post weighs those savings against the compute required to train and run a value model.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2120419265501331515 -->
- **[Choosing PPO or GRPO as the batch size changes](https://x.com/ChinmayKak/status/2120419265501331515)** · `Post` · @ChinmayKak on X · *2026-11-11*
  This commentary considers how task complexity, batch size and critic quality affect the relative cost of PPO and GRPO.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2118767808297459864 -->
- **[Common ingredients in recent agent RL recipes](https://x.com/ChinmayKak/status/2118767808297459864)** · `Post` · @ChinmayKak on X · *2026-11-07*
  The author sees several reports converging on score centering, agent-based graders and training across multiple execution environments.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2115390983818944513 -->
- **[A glossary of reinforcement learning](https://x.com/dongxi_nlp/status/2115390983818944513)** · `Post` · @dongxi_nlp on X · *2026-10-28*
  The author uses examples to connect states, actions, policies and rewards to what happens during a learning episode.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2114327139181019309 -->
- **[Recursive self-improvement and continuous learning](https://x.com/alacheng/status/2114327139181019309)** · `Post` · @alacheng on X · *2026-10-25*
  A reading recommendation on how to define self-improvement, which parts of a learning system can change and how to measure progress.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2112572273081110761 -->
- **[What should a benchmark for self-improvement measure?](https://x.com/lu__jasper/status/2112572273081110761)** · `Post` · @lu__jasper on X · *2026-10-20* · ⚠️unverified
  The author asks whether speeding up an individual training task captures the wider problem of improving the learning process.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2110839750060065216 -->
- **[A reading path for RL and inference systems](https://x.com/DavidRBellamy/status/2110839750060065216)** · `Post` · @DavidRBellamy on X · *2026-10-16* · ⚠️unverified
  A short curriculum connects large-scale training, rollout engines and the systems work required to move weights between them.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2110776316387848254 -->
- **[Five readings on PPO and critic stability](https://x.com/lu__jasper/status/2110776316387848254)** · `Post` · @lu__jasper on X · *2026-10-15* · ⚠️unverified
  A paper list on stabilizing value estimates and policy updates during language-model RL, including the GLM team’s SAO work.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2106428822220648952 -->
- **[A reinforcement learning tutorial](https://x.com/Hi_Mrinal/status/2106428822220648952)** · `Post` · @Hi_Mrinal on X · *2026-10-03* · ⚠️unverified
  The quoted author introduces a new blog post about reinforcement learning.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2102136275708879078 -->
- **[MiMo’s planned RL data release](https://x.com/eliebakouch/status/2102136275708879078)** · `Post` · @eliebakouch on X · *2026-09-22* · ⚠️unverified
  The author highlights the proposed release of the training examples and supporting framework.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2094777120601829407 -->
- **[Where PPO’s importance ratio comes from](https://x.com/cwolferesearch/status/2094777120601829407)** · `Post` · @cwolferesearch on X · *2026-09-01* · ⚠️unverified
  The post explains why the objective compares the probability of a sampled action under two policies.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2088821110456390007 -->
- **[Berkeley CS 185 and 285, spring 2026](https://x.com/caglar_ee/status/2088821110456390007)** · `Post` · @caglar_ee on X · *2026-08-16* · ⚠️unverified
  A recommendation for Sergey Levine’s deep reinforcement learning lectures.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2088759791128825975 -->
- **[Deep reinforcement learning lecture recordings](https://x.com/svlevine/status/2088759791128825975)** · `Post` · @svlevine on X · *2026-08-16* · ⚠️unverified
  The instructor points readers to the latest recordings for CS 185 and 285.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2080931306972815797 -->
- **[Estimating KL and its gradients](https://x.com/ChinmayKak/status/2080931306972815797)** · `Post` · @ChinmayKak on X · *2026-07-25* · ⚠️unverified
  A discussion of how the estimator used for a KL value can affect the gradient used in training.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2081018219746468088 -->
- **[Over-optimization and reward hacking](https://x.com/natolambert/status/2081018219746468088)** · `Post` · @natolambert on X · *2026-07-25* · ⚠️unverified
  A lecture connects reward maximization to sycophancy and other unintended model behaviors.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2027347229913014759 -->
- **[Scaling RL at McGill](https://x.com/sivareddyg/status/2027347229913014759)** · `Post` · @sivareddyg on X · *2026-02-27* · ⚠️unverified
  A recommendation for Rishabh Agarwal’s guest lecture on reinforcement learning for language models.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2027128659702681751 -->
- **[Slides on scaling RL for language models](https://x.com/agarwl_/status/2027128659702681751)** · `Post` · @agarwl_ on X · *2026-02-27* · ⚠️unverified
  The lecturer shares the slides from a McGill talk on large-scale RL.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2076450759856853336 -->
- **[Modern RL algorithms from first principles](https://x.com/konstmish/status/2076450759856853336)** · `Post` · @konstmish on X · *2026-07-13* · ⚠️unverified
  The author recommends the opening installment of a series on reinforcement learning algorithms.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2075649532747301102 -->
- **[Infrastructure behind a long-horizon RL recipe](https://x.com/zhzHNN/status/2075649532747301102)** · `Post` · @zhzHNN on X · *2026-07-11* · ⚠️unverified
  The commentary connects several training, inference and kernel projects to the systems work behind a model.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2073914850187907096 -->
- **[Training a reasoning model with GRPO](https://x.com/VukRosic99/status/2073914850187907096)** · `Post` · @VukRosic99 on X · *2026-07-06* · ⚠️unverified
  A hands-on experiment applies group-relative policy optimization to mathematical reasoning.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2069711336389615907 -->
- **[Why GLM might move away from GRPO](https://x.com/bookwormengr/status/2069711336389615907)** · `Post` · @bookwormengr on X · *2026-06-24* · ⚠️unverified
  The post points to a Chinese-language analysis of policy optimization choices for GLM.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2069074557550399929 -->
- **[A survey of agentic RL frameworks](https://x.com/cwolferesearch/status/2069074557550399929)** · `Post` · @cwolferesearch on X · *2026-06-22* · ⚠️unverified
  The blog compares how more than ten training systems organize agents, rollouts and learning.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2064821207959302343 -->
- **[Learning from tool responses](https://x.com/samsja19/status/2064821207959302343)** · `Post` · @samsja19 on X · *2026-06-11* · ⚠️unverified
  Next-token prediction on selected tool outputs could give an agent information beyond a scalar reward.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2061914706579984551 -->
- **[Inside the MAI-Thinking-1 report](https://x.com/yvbbrjdr/status/2061914706579984551)** · `Post` · @yvbbrjdr on X · *2026-06-03* · ⚠️unverified
  A recommendation for the technical details published alongside Microsoft’s reasoning model.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2061877335960281459 -->
- **[Reading Microsoft’s reasoning model report](https://x.com/eliebakouch/status/2061877335960281459)** · `Post` · @eliebakouch on X · *2026-06-03* · ⚠️unverified
  The post highlights the breadth of the 109-page technical report on MAI-Thinking-1.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2056466783994061026 -->
- **[Learning knowledge during RL](https://x.com/willcb/status/2056466783994061026)** · `Post` · @willcb on X · *2026-05-19* · ⚠️unverified
  A brief reaction to a proposed training objective for acquiring information during reinforcement learning.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2055234238660927577 -->
- **[Hands-on Modern RL in English](https://x.com/sheriyuo/status/2055234238660927577)** · `Post` · @sheriyuo on X · *2026-05-15* · ⚠️unverified
  The authors announce a downloadable English edition of the reinforcement learning tutorial.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2052458473938374658 -->
- **[Training a small model for spreadsheet retrieval](https://x.com/alexstauffer_/status/2052458473938374658)** · `Post` · @alexstauffer_ on X · *2026-05-08* · ⚠️unverified
  The team reports an RL experiment that adapts a 3B model to a narrow retrieval task.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2052209464812671476 -->
- **[Reinforcement learning for knowledge awareness](https://x.com/kalomaze/status/2052209464812671476)** · `Post` · @kalomaze on X · *2026-05-07* · ⚠️unverified
  The linked post examines whether a model can learn to recognize the limits of its knowledge.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2052133438006702517 -->
- **[Study questions for Sutton and Barto](https://x.com/real_deep_ml/status/2052133438006702517)** · `Post` · @real_deep_ml on X · *2026-05-07* · ⚠️unverified
  The author provides questions to use alongside the introductory reinforcement learning textbook.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2050855420911321407 -->
- **[Kevin Murphy’s overview of reinforcement learning](https://x.com/_avichawla/status/2050855420911321407)** · `Post` · @_avichawla on X · *2026-05-03* · ⚠️unverified
  A recommended survey for readers looking for a broad view of RL.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2049824464456851638 -->
- **[The Bellman equation explained](https://x.com/VizuaraAI/status/2049824464456851638)** · `Post` · @VizuaraAI on X · *2026-04-30* · ⚠️unverified
  A lesson connects an immediate reward with the value of the state that follows.
  *Key concepts:* RL & reasoning

<!-- resource-id: x-repost-2048053151182602610 -->
- **[GRPO on models under one billion parameters](https://x.com/neural_avb/status/2048053151182602610)** · `Post` · @neural_avb on X · *2026-04-25* · ⚠️unverified
  A fifty-minute video goes through low-level training details with small models.
  *Key concepts:* RL & reasoning

### LinkedIn saved posts

<!-- resource-id: linkedin-saved-7537094452964790273 -->
- **[Scaling RL from reasoning models to agents](https://www.linkedin.com/feed/update/urn:li:activity:7537094452964790273/)** · `Post` · LinkedIn saved · Lewis Tunstall · *—* · ⚠️unverified
  Lewis Tunstall shares his ETH lecture about scaling TRL. The examples connect multi-agent rollouts with weight updates and memory constraints.
  *Key concepts:* RL & reasoning

<!-- resource-id: linkedin-saved-7522927037825748993 -->
- **[A day of reinforcement learning with SmolLM-135M](https://www.linkedin.com/feed/update/urn:li:activity:7522927037825748993/)** · `Post` · LinkedIn Saved · Jaydeep Raijada · *—* · ⚠️unverified
  The author saw much stronger improvements in response formatting than in task ability after a one-day RL run.
  *Key concepts:* RL & reasoning
