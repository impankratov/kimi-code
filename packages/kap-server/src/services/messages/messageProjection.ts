import { projectPromptContentParts } from '@moonshot-ai/agent-core-v2';
import { isUserPromptSubmitHookPart } from '@moonshot-ai/agent-core-v2/agent/contextMemory/hookParts';
import { stripBundledSkillBlocks, type SteerMessage } from '@moonshot-ai/core/llm/origin';
import type { LoopHostCommand } from '@moonshot-ai/core/loop/index';

import type { MessageContent } from '../../protocol/message';

export { projectPromptContentParts } from '@moonshot-ai/agent-core-v2';

export function projectUserContent(message: SteerMessage): MessageContent[] {
  const origin = message.origin as { readonly kind: string; readonly name?: unknown } | undefined;
  if (origin?.kind === 'retry' || (origin?.kind === 'system_trigger' && origin.name !== 'subagent')) return [];
  return projectPromptContentParts(stripBundledSkillBlocks(message).filter((part) => !isUserPromptSubmitHookPart(part)));
}

export function projectCompactCommand(command: LoopHostCommand): { instruction?: string; content: MessageContent[] } {
  const payload = command.payload as { readonly instruction?: unknown } | undefined;
  const instruction = typeof payload?.instruction === 'string' && payload.instruction.length > 0 ? payload.instruction : undefined;
  return {
    ...(instruction === undefined ? {} : { instruction }),
    content: [{ type: 'text', text: instruction === undefined ? '/compact' : `/compact ${instruction}` }],
  };
}
