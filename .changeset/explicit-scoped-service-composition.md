---
'@moonshot-ai/agent-core-v2': patch
'@moonshot-ai/kap-server': patch
'@moonshot-ai/acp-server': patch
---

Register app, session, and agent services through explicit composition lists passed down from the application root instead of module-level side effects in a global registry, and let session hosts override scoped services per session container.
