---
'@moonshot-ai/kimi-code-sdk': patch
---

Reuse the engine's `[image]` config schema (including `upload_byte_budget`), expose the live `[image]` limit readers (`max_edge_px`, `read_byte_budget`, and `upload_byte_budget`) on harnesses backed by the in-process engine, export the compression caption prefix from the lite entry, and drop the standalone environment-only image limits class.
