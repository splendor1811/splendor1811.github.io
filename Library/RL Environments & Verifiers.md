# RL Environments & Verifiers

[[Library|Back to Library]] · Related: [[Reinforcement Learning & Reasoning]] · [[Data & Evaluation]] · [[Agents, Memory & Retrieval]]

How can you tell whether an agent learned the skill you intended to teach? These readings follow a task from the first instruction through the grader, a baseline run and a check on an unfamiliar environment.

**Suggested reading order:** Start with Wei on what makes verification cheap. Use Zhou to inspect a task, then compare how Repo2RLEnv grades code and DesignWorld grades visual work.

### Designing the task

<!-- resource-id: rl-environments-verifiers__asymmetry-of-verification -->
- **[Asymmetry of verification and verifier’s rule](https://www.jasonwei.net/blog/asymmetry-of-verification-and-verifiers-law)** · `Blog` · Jason Wei · *2025-07-15* · 🔁
  Checking a proposed answer can be much cheaper than finding it. Wei shows how investing in answer keys and test cases can widen that gap, then proposes five properties of useful feedback, including speed, low noise and the ability to distinguish partial progress.
  *Key concepts:* Verifiability, Reward design, Search, AlphaEvolve

<!-- resource-id: rl-environments-verifiers__checking-the-grader -->
- **[Building RL Environments for Superintelligence](https://preferencemodel.com/blog/building-rl-environments-for-superintelligence/)** · `Blog` · Jennifer Zhou / Preference Model · *2026-10-08* · ⭐
  A kernel can win a speed contest by lowering precision if the grader ignores the requested format. Zhou uses that gap to show how to write measurable requirements, constrain the sandbox and reward improvements that continue after the first passing solution.
  *Key concepts:* Reward design, Verifiers, Agent environments, Task difficulty

### Building and testing environments

<!-- resource-id: rl-environments-verifiers__repo2rlenv -->
- **[Repo2RLEnv](https://github.com/huggingface/Repo2RLEnv)** · `Repo` · Hugging Face · *—*
  Repo2RLEnv turns changes to a repository or recorded coding sessions into tasks with starting files, instructions, a grader and a reference solution. Check that the reference passes and the unchanged baseline fails before treating a task as usable training data.
  *Key concepts:* Coding agents, Task generation, Harbor, Verifiers

<!-- resource-id: rl-environments-verifiers__designworld -->
- **[DesignWorld](https://huggingface.co/collections/FineEnvs/designworld)** · `Repo` · FineEnvs / Perpetual Research · *—*
  Agents rebuild a layered design from a blank canvas. The grader inspects the saved file layer by layer. The collection connects demonstrations, training environments and a 420-task benchmark across 14 editors so researchers can study transfer from replicas to real applications.
  *Key concepts:* Computer use, Agent environments, Transfer, Evaluation

### X reposts

<!-- resource-id: x-repost-2132476878141411537 -->
- **[When should an RL task be retired?](https://x.com/majjigii/status/2132476878141411537)** · `Post` · @majjigii on X · *2026-12-14*
  A training task loses value as models learn to solve it reliably. A faulty grader is expensive twice over because it consumes rollout compute and can reward the wrong behavior.
  *Key concepts:* RL environments

<!-- resource-id: x-repost-2132492494567092367 -->
- **[An online book about reinforcement learning with verifiable rewards](https://x.com/neural_avb/status/2132492494567092367)** · `Post` · @neural_avb on X · *2026-12-14*
  The book starts with automatically checked answers and follows how those checks become training signals. It is an entry point for readers moving from language modeling to RLVR.
  *Key concepts:* RL environments

<!-- resource-id: x-repost-2132029003540164662 -->
- **[Where do RL environments come from?](https://x.com/alacheng/status/2132029003540164662)** · `Post` · @alacheng on X · *2026-12-13*
  FineEnvs shows how coordinates, transcripts and reference outputs can become a grader. The choice between exact matches, distance measures and model judgments depends on what counts as an acceptable answer.
  *Key concepts:* RL environments

<!-- resource-id: x-repost-2128546566302531897 -->
- **[Should every failed tool call reduce the reward?](https://x.com/cwolferesearch/status/2128546566302531897)** · `Post` · @cwolferesearch on X · *2026-12-04*
  An execution error gives a model information it can use to recover. In the ToRL math experiment Wolfe discusses, adding a separate reward penalty for every failed call did not improve final accuracy.
  *Key concepts:* RL environments

<!-- resource-id: x-repost-2128542281607381321 -->
- **[What do long software tasks teach an agent?](https://x.com/datacurve/status/2128542281607381321)** · `Post` · @datacurve on X · *2026-12-04*
  Datacurve describes scaling training infrastructure for long software tasks. The goal is to investigate which behaviors an environment teaches and which improvements carry over to other tasks.
  *Key concepts:* RL environments

<!-- resource-id: x-repost-2123170114749026737 -->
- **[Building an RL curriculum for an already trained model](https://x.com/ibragim_bad/status/2123170114749026737)** · `Post` · @ibragim_bad on X · *2026-11-19*
  The proposed workflow measures current solve rates, adjusts task difficulty and combines easy tasks into longer chains that still yield informative rewards.
  *Key concepts:* RL environments

<!-- resource-id: x-repost-2090548942404808727 -->
- **[Generating environments during training](https://x.com/nrehiew_/status/2090548942404808727)** · `Post` · @nrehiew_ on X · *2026-08-21* · ⚠️unverified
  A model learns to synthesize tasks for its own practice as training progresses.
  *Key concepts:* RL environments

<!-- resource-id: x-repost-2065097728393367794 -->
- **[Building an environment for reasoning training](https://x.com/neural_avb/status/2065097728393367794)** · `Post` · @neural_avb on X · *2026-06-11* · ⚠️unverified
  The author plans to connect a verifiable environment to a fine-tuning stack.
  *Key concepts:* RL environments

<!-- resource-id: x-repost-2053482693615034737 -->
- **[OpenEnv tutorials](https://x.com/SergioPaniego/status/2053482693615034737)** · `Post` · @SergioPaniego on X · *2026-05-10* · ⚠️unverified
  New examples show how to start building environments for reinforcement learning.
  *Key concepts:* RL environments

<!-- resource-id: x-repost-2052668971502203142 -->
- **[Reward hacking in model training](https://x.com/sheriyuo/status/2052668971502203142)** · `Post` · @sheriyuo on X · *2026-05-08* · ⚠️unverified
  The author considers why a learning system may exploit shortcomings in its checker.
  *Key concepts:* RL environments

### LinkedIn saved posts

<!-- resource-id: linkedin-saved-7538625999937183745 -->
- **[FineEnvs and open RL environments](https://www.linkedin.com/feed/update/urn:li:activity:7538625999937183745/)** · `Post` · LinkedIn saved · Adithya S Kolavi · *—* · ⚠️unverified
  The team shares open environments, data and evaluation tools across several task families. The examples connect the task given to an agent with the code that scores its behavior.
  *Key concepts:* RL environments
