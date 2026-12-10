---
'@moonshot-ai/kimi-code': patch
'kimi-code-app': patch
'kimi-code': patch
---

Send images at higher resolution with a white background for flattened transparency, upload agent-read images without shrinking them to the inline byte cap unless `[image] upload_byte_budget` is set, and raise the inline read cap from 256 KB to 500 KB (older inline images leave request history sooner; set `[image] read_byte_budget = 262144` to restore the previous cap).
