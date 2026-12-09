---
'@moonshot-ai/kap-server': minor
---

Serve the unified per-agent prompt and compaction queue: submit prompts idempotently with PUT /sessions/{id}/prompts/{prompt_id} with optional queue/steer delivery and accepted_as/turn_id receipts, mirror waiting commands over GET /sessions/{id}/prompts (with kind and instruction) and the WebSocket queue frame (including canceled_prompt_ids for withdrawn commands on live updates), reorder or abort queued commands, queue :compact while busy instead of returning 40910 (still rejecting duplicate compactions when one is already queued or running), publish agent idle status after a pre-start cancellation, cancel a running manual compaction via :cancel or /prompts/{id}:abort, and reject :reload with 40901 while commands remain queued. POST /sessions/{id}/prompts keeps its existing behavior and is marked deprecated in favor of PUT.
