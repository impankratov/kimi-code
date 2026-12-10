---
'@moonshot-ai/core': patch
'@moonshot-ai/agent-core-v2': patch
---

Declare the Kimi image policy (extra accepted formats and the 5 MB inline byte budget) on the Kimi provider definitions instead of matching the provider name in shared media code, and honor each provider's declared inline byte budget during default image compression.
