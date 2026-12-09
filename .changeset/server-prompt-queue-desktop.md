---
'kimi-code-app': minor
---

Queue prompts and /compact on the server while a session is busy, with reorder, send-now, edit, and delete actions in the queued message list that stay in sync across connected clients and a queued notice when /compact waits for the current turn. Queued prompts land directly in the queued list instead of flashing in the transcript first, and /compact can be queued with Mod+Enter or Mod+S while a turn is running. Keep the composer in a stoppable working state during context compaction so Esc or the stop button cancels a running compaction.
