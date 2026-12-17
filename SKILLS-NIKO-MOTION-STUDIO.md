ASTRA — INSTALL MOTION STUDIO STACK (nikosolenne 5-step setup) + PROVE EACH
Source: https://x.com/nikosolenne/status/2133329957388513752
Install in your environment, run one tiny test per tool, report version + test output. No tool claimed without proof. Report installed/failed honestly.

1. Codex CLI — github.com/openai/codex — agent directing everything. Prove: codex --version
2. Remotion plugin — github.com/openai/plugins/tree/main/plugins/remotion — write video in code scene by scene. Prove: render 2s 1920x1080 test MP4 with animated text + spring.
3. $imagegen skill — github.com/openai/skills/tree/main/skills/.system/imagegen — frames/backgrounds/textures per scene. Prove: generate 1 test background image, attach it.
4. $speech skill — github.com/openai/skills/tree/main/skills/.curated/speech — voiceover. Prove: 3s voice clip.
5. Whisper — github.com/openai/whisper — word-by-word synced subtitles. Prove: transcribe the speech clip, return word timestamps.
6. FFmpeg — already installed 7.1.5 per your audit, verify only.

Then: rebuild nothing yet. Report stack ready for next project (Monica). Keep Python/Pillow/FFmpeg pipeline as fallback.
