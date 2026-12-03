# Keep awake fallback

`keep-awake.webm` is an original 32 × 18 solid-color VP8 video with no audio or third-party content. It is bundled locally and loops only after an explicit Start when a native screen wake lock cannot be acquired. Video playback does not guarantee prevention of device sleep.

Recreate with `powershell -NoProfile -ExecutionPolicy Bypass -File tests/run-browser-tests.ps1 -GenerateWakeVideo`. The original canvas recording source is `tests/wake-video-source.js`.
