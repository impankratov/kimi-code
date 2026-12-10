---
'@moonshot-ai/agent-core-v2': patch
---

Store lossless originals on default media reads and fit them once at request time according to the delivery channel: inline requests compress to `[image] read_byte_budget` (raised from 256 KB to 500 KB; set `read_byte_budget = 262144` to restore the previous cap, since larger inline images drop older media from conversation history sooner), while file-upload requests compress only to `[image] max_edge_px` and the independent `[image] upload_byte_budget` (`KIMI_IMAGE_UPLOAD_BYTE_BUDGET`) when configured, caching fitted outputs in the blob store.
