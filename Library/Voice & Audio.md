# Voice & Audio

[[Library|← Back to Library index]] · Related: [[Diffusion & Flow Matching]] · [[Vision & Multimodal]] · [[Inference & Serving]]

Speech recognition, speech synthesis, audio representations, and spoken interaction. Dedicated ASR, TTS, neural-codec, and speech-to-speech resources belong in this domain.

### Speech recognition

<!-- resource-id: voice-audio__giving-speech-understanding-to-text-llms -->
- **[Giving Speech Understanding to Text LLMs Without Training](https://erogol.substack.com/p/giving-speech-understanding-to-text)** · `Blog` · Eren Gölge · *2026-12-14*
  A linear map fitted on 60 text documents transfers speech representations into frozen language models. Qwen3 answered 13 of 15 spoken questions correctly. Transcribing first still did better, and the map lost cues such as music and applause.
  *Key concepts:* Speech recognition, Representation transfer, Ridge regression, Audio encoders


<!-- resource-id: voice-audio__speech-to-text-from-scratch -->
- **[Speech-to-Text Transformer from Scratch](https://blogs.mayankpratapsingh.in/chapters/speech-to-text-from-scratch)** · `Blog` · Mayank Pratap Singh · *—*
  A PyTorch-oriented walkthrough of an ASR pipeline combining acoustic feature processing, convolutional and Transformer components, vector quantization, and CTC training. It is useful for following data and tensor transformations through a speech recognizer; training results were not reproduced.
  *Key concepts:* ASR, CTC, Transformers, Residual vector quantization, PyTorch

<!-- resource-id: voice-audio__sherpa-onnx-on-device-speech-processing -->
- **[sherpa-onnx: On-device Speech Processing](https://github.com/k2-fsa/sherpa-onnx)** · `Repo` · k2-fsa contributors · *—*
  An ONNX-based speech toolkit covering recognition, synthesis, voice activity detection, speaker processing, and related audio tasks. The repository documents language bindings and deployment platforms for local/offline applications.
  *Key concepts:* ASR, TTS, ONNX, On-device inference, Voice activity detection

<!-- resource-id: voice-audio__sequence-transduction-with-rnn-t -->
- **[Sequence-to-sequence learning with Transducers](https://lorenlugosch.github.io/posts/2020/11/transducer)** · `Blog` · Loren Lugosch · *2020-11-16*
  An illustrated introduction to RNN transducers that connects acoustic encoders, label-history prediction, and alignment paths. It contrasts RNN-T with CTC and attention-based sequence models and links a small implementation; the comparisons should be read in their 2020 context.
  *Key concepts:* ASR, RNN-T, CTC, Sequence alignment, Streaming inference

<!-- resource-id: voice-audio__speech-recognition-from-scratch-with-speechbrain -->
- **[Speech Recognition from Scratch with SpeechBrain](https://speechbrain.readthedocs.io/en/latest/tutorials/tasks/speech-recognition-from-scratch.html)** · `Blog` · SpeechBrain documentation · *—*
  A hands-on ASR recipe covering audio loading, acoustic features, model training, and decoding in SpeechBrain. It exposes the data pipeline and end-to-end recognizer components, making it useful for understanding how a training recipe fits together.
  *Key concepts:* ASR, SpeechBrain, Acoustic features, Data augmentation, Sequence-to-sequence

<!-- resource-id: voice-audio__rnn-t-based-asr-systems-slides -->
- **[RNN-T Based ASR Systems (Slides)](https://deeplearning.cs.cmu.edu/S21/document/slides/CMU_rnnt_asr_tutorial.pdf)** · `Course` · Mahaveer Jain / Facebook, hosted by CMU · *—*
  Introduces RNN-T through acoustic features, CTC comparisons, and the encoder-predictor-joiner architecture. The slides develop alignment-based training and decoding and discuss production deployment constraints.
  *Key concepts:* ASR, RNN-T, CTC, Sequence alignment, Streaming inference

<!-- resource-id: voice-audio__nemo-introduction-to-transducers -->
- **[NeMo: Introduction to Transducers](https://colab.research.google.com/github/NVIDIA/NeMo/blob/stable/tutorials/asr/Intro_to_Transducers.ipynb)** · `Repo` · NVIDIA NeMo contributors · *—*
  An educational notebook introducing transducer loss and RNN-T as an alternative to CTC-based speech recognition. It combines conceptual comparisons with NeMo code; the inspected notebook pins an older release-candidate dependency and should be adapted before use.
  *Key concepts:* ASR, RNN-T, CTC, NeMo, Sequence alignment

<!-- resource-id: voice-audio__evaluating-wav2vec2-bert-for-asr -->
- **[Wav2Vec2-BERT+LM: Transcribing Speech and Evaluating Models using Huggingface Transformers](https://kavyamanohar.com/post/evaluating-wav2vec2-bert-asr)** · `Blog` · Kavya Manohar · *—*
  A practical exploration of a pretrained speech encoder for recognition, including decoding with an external language model. The walkthrough links representation learning to ASR evaluation and discusses comparisons with other speech-model approaches.
  *Key concepts:* ASR, Wav2Vec2-BERT, Language-model decoding, Speech representations, WER

### Speech synthesis & codecs

<!-- resource-id: voice-audio__miratts -->
- **[MiraTTS](https://github.com/ysharma3501/MiraTTS)** · `Repo` · Yatharth Sharma / ysharma3501 · *—*
  A Spark-TTS-derived speech model with an inference recipe combining LMDeploy and FlashSR audio enhancement. The README documents reference-audio conditioning and batch generation; its speed claims are specific to the author's setup.
  *Key concepts:* TTS, Speech synthesis, LMDeploy, Audio super-resolution, Voice cloning

<!-- resource-id: voice-audio__a-practical-guide-to-llm-based-text-to-speech -->
- **[LLM based Audio models](https://huggingface.co/blog/YatharthS/llm-tts-models)** · `Blog` · Yatharth Sharma / Hugging Face · *2025-12-18*
  Introduces speech synthesis built from a language model and neural audio codecs, connecting codebooks and token rates to generation cost. Useful for comparing discrete speech representations and the modeling choices behind LLM-based TTS.
  *Key concepts:* TTS, Neural audio codecs, Autoregressive models, Vector quantization, Speech representations

<!-- resource-id: voice-audio__making-neutts-200x-realtime -->
- **[How to make NeuTTS-air generate over 200 seconds of audio in a single second.](https://huggingface.co/blog/YatharthS/making-neutts-200x-realtime)** · `Blog` · Yatharth Sharma / Hugging Face · *2025-11-21*
  An engineering report on accelerating NeuTTS Air with LMDeploy and cache-oriented inference optimizations. The reported real-time multiple is a benchmark on a specified GPU and precision configuration, not a portable latency guarantee.
  *Key concepts:* TTS, LMDeploy, KV cache, Quantization, Inference benchmarking

<!-- resource-id: voice-audio__voxcpm-tokenizer-free-tts-for-context-aware-speech-generation -->
- **[VoxCPM: Tokenizer-Free TTS for Context-Aware Speech Generation and True-to-Life Voice Cloning](https://arxiv.org/abs/2509.24650)** · `Paper` · VoxCPM authors / arXiv · *2025-09-29*
  VoxCPM separates semantic-prosodic planning from residual acoustic detail and conditions a local diffusion decoder on those representations. The abstract describes end-to-end training without an external speech tokenizer and reports results for a 0.5B model.
  *Key concepts:* TTS, Diffusion models, Speech representations, Autoregressive models, End-to-end training

<!-- resource-id: voice-audio__optimizing-quality-vs-latency-in-speech-generation -->
- **[Optimizing Quality vs. Latency in Speech Generation](https://gradium.ai/blog/optimizing-quality-vs-latency)** · `Blog` · Gradium · *2026-02-11*
  Gradium explains delayed-streams speech models and the tradeoff among first-audio latency, batch size and the number of residual audio codebooks. CUDA graphs and kernel fusion reduce launch overhead for small streaming models. The article's real-time-factor convention should be checked before comparing it with ASR/TTS benchmarks.
  *Key concepts:* TTS, Streaming audio, Neural audio codecs, CUDA graphs, Latency

<!-- resource-id: voice-audio__tada-text-acoustic-dual-alignment -->
- **[Opensourcing TADA: Fast, Reliable Speech Generation Through Text-Acoustic Synchronization](https://hume.ai/blog/opensource-tada)** · `Blog` · Sharath Rao & Mori Liu / Hume AI · *2026-03-10*
  TADA aligns one continuous acoustic representation with each text token, then uses a flow-matching head to generate speech features. Hume reports reduced generation cost and fewer text omissions or insertions under its evaluation protocol. Reported hallucination reductions apply to the tested settings, not a proof that speech errors are impossible.
  *Key concepts:* TTS, Flow matching, Text-audio alignment, Speech representations, Hallucination evaluation

<!-- resource-id: voice-audio__zipvoice-flow-matching-speech-synthesis -->
- **[ZipVoice: Flow-Matching Speech Synthesis](https://github.com/k2-fsa/ZipVoice)** · `Repo` · k2-fsa / ZipVoice contributors · *—*
  A lightweight flow-matching TTS model family with recipes for speech generation and dialogue-oriented variants. The README provides pretrained assets, examples, and deployment details; its quality and speed comparisons remain the authors' reported evaluations.
  *Key concepts:* TTS, Flow matching, Voice cloning, Dialogue speech, Model deployment

<!-- resource-id: voice-audio__x2streaming-tts-causal-token-level-text-to-speech-from-streaming-text-with-speech-state-inheritance -->
- **[X2Streaming-TTS: Causal Token-Level Text-to-Speech from Streaming Text with Speech-State Inheritance](https://arxiv.org/abs/2608.18661)** · `Paper` · Rime Wen, Zehan Liu et al. / arXiv · *2026-08-19*
  Presents token-level TTS that accepts asynchronously arriving text without reading future input. Uncertainty-aware segmentation and inherited speech state address ambiguous prefixes and continuity across chunks, with latency and quality evaluated under the authors' stated serving conditions.
  *Key concepts:* Streaming TTS, Causal generation, Speech-state inheritance, Segmentation, Low-latency speech

<!-- resource-id: voice-audio__pocket-tts -->
- **[Pocket TTS](https://github.com/kyutai-labs/pocket-tts)** · `Repo` · Kyutai · *—*
  A lightweight speech-synthesis implementation designed for CPU execution, audio streaming, and voice conditioning. The README separates inference interfaces, model variants, and newly released training material; hardware-specific speed claims and voice quality were not independently tested.
  *Key concepts:* Text-to-speech, CPU inference, Streaming audio, Voice conditioning, Speech training

<!-- resource-id: voice-audio__audio8-tts-preview-0-1b-onnx-int8 -->
- **[Audio8 TTS Preview 0.1B — ONNX INT8](https://huggingface.co/Edge0/audio8-TTS-0.1B-ONNX-INT8)** · `Repo` · Audio8 / Edge0 · *—*
  A CPU-oriented model package for compact multilingual TTS, combining quantized token-generation graphs with audio-codec components. The model card separates downloadable weights from the compatible runtime and warns that the older runtime for a different model variant is incompatible.
  *Key concepts:* Text-to-speech, ONNX, INT8 quantization, CPU inference, Audio codecs


### Spoken interaction

<!-- resource-id: voice-audio__hibiki-zero-low-latency-speech-to-speech-translation -->
- **[Simultaneous Speech-to-Speech Translation Without Aligned Data](https://arxiv.org/abs/2602.11072)** · `Paper` · Hibiki-Zero authors / arXiv · *2026-02-11*
  Hibiki-Zero first learns high-latency speech translation with sentence-level alignments, then uses GRPO to reduce latency while maintaining translation quality. The method avoids word-level alignment heuristics and provides weights, inference code and evaluation data.
  *Key concepts:* Speech translation, GRPO, Latency, Speech-to-speech, Reinforcement learning

<!-- resource-id: voice-audio__delayed-streams-modeling-streaming-speech-models -->
- **[Delayed Streams Modeling: Streaming Speech Models](https://github.com/kyutai-labs/delayed-streams-modeling)** · `Repo` · Kyutai Labs · *—*
  The official implementation hub for Kyutai streaming speech recognition and synthesis. Its README describes delayed-stream modeling, word timestamps and semantic voice activity, and separates research and deployment implementations across PyTorch, Rust, and MLX.
  *Key concepts:* Streaming audio, ASR, TTS, Voice activity detection, Speech-to-speech

<!-- resource-id: voice-audio__real-time-hallucination-correction-in-voice-agents -->
- **[Real-Time Hallucination Correction at Zero Latency Cost](https://giga.ai/hallucinations)** · `Blog` · Esha Dinne, Rishi Alluri & Arnab Maiti / Giga · *2026-05-07*
  Giga runs a verifier concurrently with voice playback, using the gap between text-generation and speaking speed to detect unsupported output. It either replaces unheard audio or explicitly corrects speech already heard, and discards temporary correction hints afterward. This is an implementation report with production-specific tradeoffs, not a guarantee of factual output.
  *Key concepts:* Voice agents, Hallucination detection, Streaming audio, Verification, Latency

### LinkedIn saves · Aug–Nov 2026
<!-- resource-id: linkedin-saved-7522379040696221696 -->
- **[One of the biggest gains from fusing speech recognition with the LLM in a voice agent is contextual speech understanding.](https://www.linkedin.com/feed/update/urn:li:activity:7522379040696221696/)** · `Blog` · Matt Henderson / LinkedIn · *2026-10-31* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Matt Henderson. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7521605187002650624 -->
- **[How does Multimodal Generation work in LLMs?](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-multimodal-generation)** · `Blog` · Maarten Grootendorst / LinkedIn · *2026-10-29* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Maarten Grootendorst. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7521317022446637056 -->
- **[The fastest, lowest-cost batch transcription with Qwen3-ASR](https://www.baseten.co/blog/fastest-lowest-cost-qwen3-asr-batch-transcription/)** · `Blog` · Hasan Khan / LinkedIn · *2026-10-28* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Hasan Khan. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7521171366436339712 -->
- **[What do S2S models actually remember? Neethu Mariam Joy](https://www.linkedin.com/feed/update/urn:li:activity:7521171366436339712/)** · `Blog` · Neethu Mariam Joy / LinkedIn · *2026-10-28* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Neethu Mariam Joy. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7511443051605549056 -->
- **[Why 7 of Our 34 Jev Metrics Never Reached 95% Neethu Mariam Joy](https://www.linkedin.com/feed/update/urn:li:activity:7511443051605549056/)** · `Blog` · Neethu Mariam Joy / LinkedIn · *2026-10-01* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Neethu Mariam Joy. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7519851443802206208 -->
- **[A voice agent can have great STT, a strong LLM and natural TTS—and still get the timing wrong.](https://www.linkedin.com/feed/update/urn:li:activity:7519851443802206208/)** · `Blog` · Shaik Gouse Pasha / LinkedIn · *2026-10-24* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Shaik Gouse Pasha. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7511449801335451648 -->
- **[We release a blogpost today showing that Pocket TTS, our 100M parameter on-device TTS, can be trained with drifting, the new one-step generative objec](https://www.linkedin.com/feed/update/urn:li:activity:7511449801335451648/)** · `Blog` · Kyutai / LinkedIn · *2026-10-01* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Kyutai. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7517929087848583169 -->
- **[The Blind Spot in STT Benchmarks: Telephony Neethu Mariam Joy](https://www.linkedin.com/feed/update/urn:li:activity:7517929087848583169/)** · `Blog` · Neethu Mariam Joy / LinkedIn · *2026-10-19* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Neethu Mariam Joy. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7517605946701811712 -->
- **[Mình thử tối ưu serving cho Zipformer ASR, lấy C++ server của sherpa-onnx làm baseline, giữ nguyên model ONNX và chạy trên cùng loại GPU.](https://github.com/dotieuthien/zipformer-asr-lite/blob/main/OPTIMIZATION.md)** · `Repo` · Thien Do-Tieu / LinkedIn · *2026-10-18* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Thien Do-Tieu. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7517447049789804544 -->
- **[Qwen-Audio-Jev: A Unified Interface for Audio Decisions](https://arxiv.org/abs/2610.21614)** · `Paper` · Orchid C. / LinkedIn · *2026-10-18* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Orchid C.. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7516498820596277268 -->
- **[We’re releasing the largest open-source collection of multilingual, multimodal RL environments, with 𝟭𝟮𝗠+ tasks across OpenEnv environments.](https://huggingface.co/collections/FineEnvs/multilingual-multimodal-envs)** · `Blog` · Adithya S Kolavi / LinkedIn · *2026-10-15* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Adithya S Kolavi. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7513076096909742080 -->
- **[We Benchmarked 9 Decision Models on the 1360 Voice Agent Calls. Here's How It Turned Out Neethu Mariam Joy](https://www.linkedin.com/feed/update/urn:li:activity:7513076096909742080/)** · `Blog` · Neethu Mariam Joy / LinkedIn · *2026-10-06* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Neethu Mariam Joy. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7515509385985474560 -->
- **[Mình đang làm một project có sử dụng TTS tiếng Việt nên mình có dịp tìm hiểu sâu hơn về VieNeu-TTS v3 Turbo của một bạn kĩ sư giỏi Việt Nam.](https://github.com/dotieuthien/vieneu-tts-lite)** · `Repo` · Thien Do-Tieu / LinkedIn · *2026-10-12* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Thien Do-Tieu. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7510072343902388224 -->
- **[Target-speaker adaptation in text-to-speech synthesis: a comparison of efficient fine-tuning and zero-shot methods - Journal on Audio, Speech, and Music Processing](https://doi.org/10.1186/s13636-026-00479-w)** · `Blog` · Kishor K.L. / LinkedIn · *2026-09-27* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Kishor K.L.. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7514717135302983680 -->
- **[We made a speech model 13× smaller by making it repeat itself.](https://www.linkedin.com/feed/update/urn:li:activity:7514717135302983680/)** · `Blog` · Nathan Roll / LinkedIn · *2026-10-10* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Nathan Roll. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7513037690896805888 -->
- **[🚀 𝐃𝐨 𝐒𝐩𝐞𝐞𝐜𝐡-𝐋𝐋𝐌𝐬 𝐫𝐞𝐚𝐥𝐥𝐲 𝐧𝐞𝐞𝐝 𝐚 𝐬𝐩𝐞𝐞𝐜𝐡 𝐞𝐧𝐜𝐨𝐝𝐞𝐫?](https://arxiv.org/abs/2610.01695)** · `Paper` · Mohan Shi / LinkedIn · *2026-10-06* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Mohan Shi. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7512847892525793280 -->
- **[We are releasing FASTDIAR!](https://github.com/microsoft/fastdiar)** · `Repo` · Nikita Torgashov / LinkedIn · *2026-10-05* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Nikita Torgashov. The post exposed 4 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7514074958591975424 -->
- **[Our Engineering Blog is on fire!](https://www.linkedin.com/feed/update/urn:li:activity:7514074958591975424/)** · `Blog` · Gonzalo Córdova Pou / LinkedIn · *2026-10-08* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Gonzalo Córdova Pou. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7513257958277840896 -->
- **[🎧✨ A new type of audio tokens 🚀 Excited to share our new work, GS-Codec, accepted to NeurIPS 2026!](https://arxiv.org/abs/2610.04651)** · `Paper` · Eliya Nachmani / LinkedIn · *2026-10-06* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Eliya Nachmani. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7512003501703462913 -->
- **[Start learning GPU programming with one fully animated YouTube lecture.](https://www.youtube.com/watch?v=dEZP1qUNTOk)** · `Course` · Mayank Pratap Singh / LinkedIn · *2026-10-03* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Mayank Pratap Singh. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7509828671659016192 -->
- **[I trained a turn detection model from scratch.](https://github.com/Mayankpratapsingh022/Turn-Detection-Model-Whisper-Tiny-Dual-Scale-Attention-Classification-Head-for-Low-Latency-Voice-AI)** · `Repo` · Mayank Pratap Singh / LinkedIn · *2026-09-27* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Mayank Pratap Singh. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7508204892239343618 -->
- **[Can you adapt an LLM-based ASR model to a new domain without any target-domain audio?](https://www.isca-archive.org/interspeech_2026/burdisso26_interspeech.pdf)** · `Blog` · Sergio Burdisso / LinkedIn · *2026-09-22* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Sergio Burdisso. The post exposed 2 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7506753949773901824 -->
- **[Plugged Jev from TypeSafe AI with Gradium's STT today, mostly to understand what it does for tool calling in voice agents.](https://www.linkedin.com/feed/update/urn:li:activity:7506753949773901824/)** · `Blog` · Pratim Bhosale / LinkedIn · *2026-09-18* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Pratim Bhosale. No external source URL was exposed in the expanded card, so the post permalink is retained as the resource URL.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7501275444743278592 -->
- **[🎉 Really excited to officially announce that "SignSparK: Efficient Multilingual Sign Language Production via Sparse Keyframe Learning" has been accep](https://arxiv.org/pdf/2603.10446)** · `Paper` · Low Jian He / LinkedIn · *2026-09-03* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Low Jian He. The post exposed 4 source links; the first is used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

<!-- resource-id: linkedin-saved-7490039392242184192 -->
- **[Speech-to-speech crossed 10k GitHub stars after two years of work!](https://github.com/huggingface/speech-to-speech)** · `Repo` · Andrés Marafioti / LinkedIn · *2026-08-03* · ⚠️unverified
  Saved by the owner from a LinkedIn post by Andrés Marafioti. The post exposed the linked source used above; the LinkedIn permalink is retained in provenance.
  *Key concepts:* Voice and audio, LinkedIn saved post

### X reposts

<!-- resource-id: x-repost-2102421991240401113 -->
- **[Turn taking in voice assistants](https://x.com/alexxubyte/status/2102421991240401113)** · `Post` · @alexxubyte on X · *2026-09-22* · ⚠️unverified
  The post examines why a spoken assistant may interrupt someone who has not finished speaking.
  *Key concepts:* Voice & audio

<!-- resource-id: x-repost-2096914876346359816 -->
- **[Open audio models for local devices](https://x.com/SamuelZengML/status/2096914876346359816)** · `Post` · @SamuelZengML on X · *2026-09-07* · ⚠️unverified
  A team looks back at several generations of on-device audio releases.
  *Key concepts:* Voice & audio

<!-- resource-id: x-repost-2084754585563111444 -->
- **[Four perspectives on in-context speech synthesis](https://x.com/NanaHou_/status/2084754585563111444)** · `Post` · @NanaHou_ on X · *2026-08-05* · ⚠️unverified
  The post groups modern text-to-speech approaches by how they use context.
  *Key concepts:* Voice & audio

<!-- resource-id: x-repost-2059243470469185617 -->
- **[MOSS-TTS version 1.5](https://x.com/ModelScope2022/status/2059243470469185617)** · `Post` · @ModelScope2022 on X · *2026-05-26* · ⚠️unverified
  The post introduces an updated speech synthesis model and links to a demonstration.
  *Key concepts:* Voice & audio

<!-- resource-id: x-repost-2052033331546698209 -->
- **[Building a first voice agent](https://x.com/manthanguptaa/status/2052033331546698209)** · `Post` · @manthanguptaa on X · *2026-05-06* · ⚠️unverified
  An account of the difference between implementing a voice agent and speaking to it on an actual call.
  *Key concepts:* Voice & audio

### LinkedIn saved posts

<!-- resource-id: linkedin-saved-7538221671024095232 -->
- **[A 1.7B model for streaming audio decisions](https://www.linkedin.com/feed/update/urn:li:activity:7538221671024095232/)** · `Post` · LinkedIn saved · Matt Henderson · *—* · ⚠️unverified
  The Dialog team adapts an ASR model to answer questions about an unfinished audio stream. It varies the questions and cutoff times during training and tunes the audio encoder more slowly.
  *Key concepts:* Voice & audio

<!-- resource-id: linkedin-saved-7531005036211085312 -->
- **[TurnMoshi for dialogue turn taking](https://www.linkedin.com/feed/update/urn:li:activity:7531005036211085312/)** · `Post` · LinkedIn Saved · Sathvik Udupa · *—* · ⚠️unverified
  The team adds probes to a full-duplex speech model, then prunes and distills it into a smaller system that predicts when a speaker will yield the floor.
  *Key concepts:* Voice & audio

<!-- resource-id: linkedin-saved-7524144787520946176 -->
- **[Tool use in speech-to-speech models](https://www.linkedin.com/feed/update/urn:li:activity:7524144787520946176/)** · `Post` · LinkedIn Saved · Neethu Mariam Joy · *—* · ⚠️unverified
  A review of recent speech model releases considers why calling tools during conversation is still difficult for native speech systems.
  *Key concepts:* Voice & audio

<!-- resource-id: linkedin-saved-7523483969367986177 -->
- **[Audio decision models for voice applications](https://www.linkedin.com/feed/update/urn:li:activity:7523483969367986177/)** · `Post` · LinkedIn Saved · Hasan Jilani · *—* · ⚠️unverified
  Specialized models can interpret conversational cues and return structured decisions independently of the main language model.
  *Key concepts:* Voice & audio

<!-- resource-id: linkedin-saved-7523963070520610816 -->
- **[Hima ASR for Indian languages](https://www.linkedin.com/feed/update/urn:li:activity:7523963070520610816/)** · `Post` · LinkedIn Saved · Prahaladha Reddy · *—* · ⚠️unverified
  The author introduces an open-weight speech model that supports transcription and speech-based decisions in several Indian languages.
  *Key concepts:* Voice & audio
