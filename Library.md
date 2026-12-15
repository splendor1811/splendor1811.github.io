# 📚 Library — Frontier AI Research Atlas

A Library organized into 14 AI research domains and one separate area for life, career, and finance. Entries contain a source, a concise learning note, and a publication date when it can be established. Source review, publication time, and capture time are different things.

## ⭐ Priority queue (read/watch first)

- **[Building RL Environments for Superintelligence](https://preferencemodel.com/blog/building-rl-environments-for-superintelligence/)** — Matching each instruction to a checkable outcome → [[RL Environments & Verifiers]]
- **[Jev-enomics](https://witheveryday.ai/field-notes/jev-enomics)** — Why a more accurate supplier matcher accepted more wrong answers → [[Decision Models]]
- **[Current RL Paradigm](https://www.yuggupta.com/blog/current-rl-paradigm)** — Four distillation methods tested against small, revealing baselines → [[Post-Training & Alignment]]
- **[On-Policy Distillation](https://thinkingmachines.ai/blog/on-policy-distillation/)** — Thinking Machines' OPD research and experiments → [[Post-Training & Alignment]]
- **[How GPT, Claude, and Gemini are actually trained and served — Reiner Pope](https://www.youtube.com/watch?v=xmkSf5IS-zw)** — training and serving systems talk → [[Post-Training & Alignment]]
- **[Is Frontier Asynchronous RL Solved?](https://luk-huang.github.io/personal-website/blog/is-frontier-asynchronous-rl-solved.html)** — the training–inference mismatch, surveyed → [[Reinforcement Learning & Reasoning]]
- **[Hands-On Modern RL](https://github.com/walkinglabs/hands-on-modern-rl)** 🔁 — a practical starting course for RL → [[Reinforcement Learning & Reasoning]]
- **[The Principles of Diffusion Models](https://arxiv.org/pdf/2510.21890)** — book-length foundations → [[Diffusion & Flow Matching]]
- **[Stanford CME296: Diffusion & Large Vision Models](https://www.youtube.com/watch?v=tr-CUpw--ck&list=PLoROMvodv4rNdy8rt2rZ4T2xM0OjADnfu)** — lecture series → [[Diffusion & Flow Matching]]
- **[EfficientML.ai L20 — Distributed Training](https://www.youtube.com/watch?v=jb91nEH2g_0)** — MIT 6.5940 distributed training lecture → [[Distributed Training]]
- **[Harness Engineering for Self-Improvement](https://lilianweng.github.io/posts/2026-07-04-harness/)** — Lilian Weng on agent runtimes, evaluation, and bounded improvement → [[Agents, Memory & Retrieval]]
- **[Toward RL on mixed-precision, mixed-accelerator samplers](https://modal.com/blog/toward-rl-on-mixed-precision-mixed-accelerator-samplers)** — stabilizing asynchronous RL across heterogeneous sampling hardware → [[Reinforcement Learning & Reasoning]]
- **[Looped Transformers: Thinking twice with the same weights](https://dlouapre-looped-transformers.hf.space/)** — experiments separating reasoning depth from parameter memory → [[LLM Architecture & Scaling]]
- **[Speculative Encoding: Many-to-Many Cache Translation](https://labs.baseten.co/articles/speculative-encoding-many-to-many-cache-translation)** — moving computed context across model families without re-prefill → [[Inference & Serving]]
- **[Honey I judged the rollouts](https://chinmaykarkar.com/blog/llm_credit_assignment/)** — controlled evidence on span-level judge credit and reasoning efficiency → [[Reinforcement Learning & Reasoning]]
- **[Predicting LoRA size for any dataset](https://engram.com/blog/lora-size)** — sizing adapter rank from dataset information content and measured capacity → [[Post-Training & Alignment]]
- **[Learning from Rewards](https://bearbearyu1223.github.io/posts/llm-architectures-learning-from-rewards/)** — GRPO from scratch with shuffled-reward controls → [[Reinforcement Learning & Reasoning]]
- **[AsyncGRPOTrainer is stable](https://huggingface.co/spaces/trl-lib/async-grpo-stable)** — practical asynchronous RL with vLLM, agents, and LoRA → [[Reinforcement Learning & Reasoning]]
- **[Rollout–Training Mismatch in LLM RL](https://zhoutongfu.github.io/zhoutong-ai-blog/posts/rl-mismatch-mitigation/)** — a careful map of correction, alignment, and stale-trajectory limits → [[Reinforcement Learning & Reasoning]]

## 🗂️ Domains

| Domain | What's inside | Entries |
|---|---|---:|
| [[Foundations & Math]] | Math, ML/LLM courses, interviews, engineering foundations | 46 |
| [[LLM Architecture & Scaling]] | Attention, architectures, scaling laws, pretraining | 99 |
| [[Post-Training & Alignment]] | SFT, preference optimization, LoRA, distillation, alignment | 115 |
| [[Reinforcement Learning & Reasoning]] | RL algorithms, reasoning, rewards, RL infrastructure | 156 |
| [[RL Environments & Verifiers]] | Task design, grading, environment quality and transfer | 15 |
| [[Diffusion & Flow Matching]] | Diffusion theory, flow matching, VAEs, text and video generation | 51 |
| [[Voice & Audio]] | ASR, TTS, audio representations, streaming speech | 56 |
| [[Vision & Multimodal]] | Vision encoders, video architectures, OCR, multimodal interaction | 17 |
| [[Agents, Memory & Retrieval]] | Agent foundations, harnesses, context, memory, tool use | 45 |
| [[Inference & Serving]] | Inference engines, decoding, KV caches, distributed serving | 155 |
| [[Distributed Training]] | DDP/FSDP, ZeRO, tensor and pipeline parallelism, training systems | 58 |
| [[GPU, CUDA & Kernels]] | CUDA, Triton, matmul, FlashAttention, profiling, hardware | 116 |
| [[Decision Models]] | Typed decisions, Jev, routing, calibration, thresholds, failure analysis | 22 |
| [[Data & Evaluation]] | Training data, human annotation, judges, verifiers, evaluation | 41 |
| [[Life, Career & Finance]] | Personal finance, career growth, habits, reflective self-development | 22 |

*Total: 1,014 entries across 15 topics. All original resource IDs are retained when an entry moves domains, preserving notes, highlights, favorites, and reading progress. Existing duplicate entries remain separate for the same reason.*

Publishers are sources, not domains: use the Source filter to collect Thinking Machines, Lilian Weng, or other publishers. Each resource has one primary subject; cross-domain relationships are stored in provenance. RL is a method and post-training is a training stage, so a resource may connect to both without being duplicated.

## Source review and intake

### December 16, 2026

The Reposts tab showed 152 distinct posts across two passes, with 150 in common. Two were missing from the source inventory. An earlier timeline capture contained one additional omission. The inventory now links 573 distinct X reposts to 553 Library resources. A shared paper can have several repost links. Repost counts always refer to individual posts.

All 47 reposts, 13 LinkedIn saves and two X bookmarks in the December 15 batch now lead to Library resources. Earlier public references from these feeds also have entries. A post summary may cover only the visible post. Unverified entries keep their original links for further reading. Dates labeled “First seen” record observation when the activity date is unknown.

### December 15, 2026

The latest check added 47 X reposts and 13 LinkedIn saves above the November 29 checkpoints. The X timeline and date-filtered searches together identified 47 distinct reposts. Each appeared under the owner’s repost filter in a single calendar day in Vietnam. LinkedIn showed 668 saved posts and exposed their order without a save timestamp.

For this first X Bookmarks check, the two posts published since November 29 are included in bookmark order. Publication is used only to limit coverage. The save dates remain unknown. Future checks can stop at the previous checkpoint.

The initial pass created ten new reading notes, linked two references to existing entries and left 50 references awaiting review. The December 16 update added those 50 references to the Library. The ten notes cover eight complete articles, a repository README and a project collection. The inbox preserves separate discovery links for the same work. Coverage is limited to visible results.

### Earlier checks

The October 10, 2026 refresh added 74 substantive sources from the captured Edge tabs, 9 missing Lilian Weng articles, and 2 separately identified official-documentation alternatives. Notes were grounded in inspected abstracts, documentation, READMEs, or relevant article sections. This does **not** mean every paper, lecture, experiment, or linked resource was fully read or reproduced.

The Edge capture contains 198 tabs across four windows, representing 190 normalized URLs. Every URL has a disposition in the private audit ledger. The Edge/Lilian and official-follow-up portion of **Sources & inbox** contains 184 records: 85 imported resources, 47 existing/related-source records, and 52 needing review. Seventeen private, local, unrelated, challenge-only, or privacy-unconfirmed records are withheld from public data.

The X browser timeline yielded 420 unique observed reposts across 241 frames, ending after eight frames with no new items and extending beyond May; the user accepted this visible boundary. Every observation is retained in a separate private ledger, including 87 posts whose original publication predates June and whose repost date remains unresolved. Exact repost timestamps and archive-level completeness are not claimed.

The public Sources & inbox currently contains 863 records: 399 linked to imported resources, 121 matching existing resources, and 343 still awaiting promotion. This includes 523 X observations and 156 LinkedIn saved-post records. These counts are derived from the current intake rather than an earlier snapshot. Three unrelated observations from the original research pass remain private; the unrelated iPhone giveaway from October 25 is retained only in the ignored local audit. A post may link to several sources: matching one does not mark its other links, videos, quoted posts, or author replies as reviewed.

The November 3 LinkedIn saved-post pass supports both LinkedIn layouts, expands truncated cards, and follows the page's explicit “Show more results” pagination. It captured 144 posts whose activity timestamps fall from August 3 through November 3, 2026. Nine already-inventoried items were omitted after exact-source or high-confidence title matching; the previously reviewed AI Next Labs lesson and all 135 additional posts are now first-class Library resources. Eighty open their exposed original destinations, while 55 retain the LinkedIn post because no external URL was visible. Original saved-post permalinks remain in provenance and private raw captures remain ignored.

The November 29 X refresh was extended to 207 visible timeline frames and yielded 500 unique repost roots, stopping after eight consecutive frames added nothing rather than at the 300-frame ceiling. Forty of 43 newly observed roots are now public intake records: four connect to already reviewed resources and 36 remain queued; the previously excluded iPhone giveaway and two non-resource personal posts stay private. Twelve linked primary articles from the earlier pass were read in full and imported, covering looped Transformers, pretraining evaluation, heterogeneous asynchronous RL, score centering, agentic-judge credit assignment, cache translation, inference streaming, and Marin/Inkling disclosures. This is a stable visible-UI boundary, not proof of archive completeness or exact repost times.

The same-day LinkedIn Saved Posts refresh loaded 657 unique visible posts through the page's explicit pagination and re-observed all 136 prior public IDs. The 20 posts above the first earlier checkpoint form the recent delta: five linked primary articles were read in full and imported, one matches an existing MOPD resource, and fourteen remain in the review inbox. Another 501 newly observed IDs are older archive material below the checkpoint and were deliberately not presented as recent additions or bulk-promoted without review. Visible UI capture still cannot prove archive completeness.

The October 18, 2026 recent-only pass reviewed 25 visible repost roots and 243 rendered comments, including 32 same-author comments. Eighteen threads reached a visible recommendation boundary; seven stopped at a bounded scroll limit and may have further comments. Fourteen source resources were added from twelve newly observed roots, while four roots were queued with specific review limitations. Three of the added resources are explicitly metadata-only. Nine of the 25 roots already had Library/intake records. Exact repost times, hidden or ranked replies, and complete comment coverage are not claimed.

The October 25 recent-only pass sampled 33 visible timeline roots, of which 16 were above the previous checkpoint. Eight were linked to newly imported, publisher-verified resources; seven were queued for further review, and one unrelated iPhone giveaway was excluded from public intake at the user's request (its capture remains in the ignored local audit). Two root-page navigations initially loaded a neighboring post; both were discarded and then recaptured with exact-root checks. The bounded comment scan is not an exhaustive record of hidden/ranked replies. Three additional diffusion-language papers (MDLM, Dream 7B, Mercury) were researched and added as foundational companions, not misrepresented as repost discoveries. Original-post dates are not repost dates.

The final saved author-comment checkpoint covers 420 observed threads: 397 sampled exact-author scans and 23 explicit zero-reply observations, with 0 unreadable attempts and 0 unattempted threads. Captures retain 888 unique author replies; 126 roots have links in author replies and 0 captured reply bodies remain truncated. Main captures contain text for 417 posts and link cards for 2 additional posts; 1 legacy unavailable-body record retains its visible link card and timeline context. Discovered source-link replies are retained alongside the original repost in each resource's discovery trail. These bounded scans do not establish exhaustive hidden/ranked comment coverage or exact repost dates; technical review of linked sources remains separately recorded.

Two additional X articles from the original Edge inventory were captured separately, with 14 sampled same-author replies and 10 distinct destination URLs inventoried. They remain needs-review for technical content and are not added to the 420-repost count. Their original post dates are not treated as repost dates.

## 🔖 Entry conventions

- **Type:** `Blog` · `Paper` · `Video` · `Course` · `Book` · `Repo` · `News`.
- **Format:** a permanent `<!-- resource-id: … -->` comment, then `**[Title](url)** · Type · Source · *date*`, a short summary, and a `*Key concepts:*` line.
- **Markers:** ⭐ = priority reading; 🔁 = suggested starting point; ⚠️unverified = a legacy entry needing verification. Absence of this legacy marker alone is not evidence of a source review.
- **Publication dates:** use a date explicitly supported by the source, or `—` when unknown. Do not substitute an update, event, or capture date. For linked works, the announcement or repost date is not the publication date; a directly reviewed X article may use its own original publication date.
- **Provenance:** `Library/provenance.json` records the reviewed source URL, observed/reviewed times, review scope, and related domains. “Primary” means the original publisher material was inspected; the note states whether that was an abstract, excerpt, or repository overview.
- **Pending sources:** `Library/intake.json` tracks public sources without inventing technical summaries for unread videos, inaccessible pages, or metadata-only records.

### Adding or updating an entry

Choose the primary research domain and an appropriate learning section. Use a few reusable concepts rather than turning full sentences into tags. Preserve every existing resource-ID comment when renaming or moving an entry, and check URL aliases and editions before adding a duplicate. Add source-review evidence separately from publication metadata.

Private chats, local file paths, personal feeds, and documents of unconfirmed visibility do not belong in the public intake. Keep those identifiers in the ignored local audit until their status is resolved.

## 🔗 Related notes

- `2026/RESOURCE.md` — an older resource index. Its coverage overlaps this Library and has not been exhaustively reconciled in this refresh.
- `DATALAKE.md` — an older operations-focused index, retained separately.

## Remaining review work

The Sources & inbox page lists outstanding public videos, collections, articles, papers, and documents individually with access or review limitations. Older Library entries may also require checking; 16 existing entries received evidence-backed metadata, summary, or quality annotations in this refresh. Capturing a tab, finding a title, or reaching a login page is never treated as reading the source.
