import type { PublicAgentDefinition } from "#shared/agent-definition.js";
import type { ExactDefinition } from "#public/definitions/exact.js";

export type {
  AgentRunnerContext,
  AgentModelOptionsDefinition,
  AgentBuildDefinition,
  AgentExperimentalDefinition,
  AgentWorkflowDefinition,
  AgentWorkflowWorldDefinition,
  PublicAgentRunnerDefinition as AgentRunnerDefinition,
  PublicAgentModelDefinition as AgentModelDefinition,
  PublicAgentCompactionDefinition as AgentCompactionDefinition,
} from "#shared/agent-definition.js";
import type { PublicAgentRunnerDefinition } from "#shared/agent-definition.js";

/**
 * Additive public agent configuration authored in `agent.ts`.
 *
 * The compiler derives identity at compile time from `manifest.agentId` (the
 * package name or app-root basename), so do not author a `name` field.
 *
 * Declare authentication and network policies on the channel that handles the
 * inbound request, not here. See `eve/channels/auth` for the verifier helpers a
 * channel uses to gate its `fetch` handler.
 */
export type AgentDefinition = PublicAgentDefinition;

/**
 * Defines the agent configuration authored in `agent.ts` and returns it
 * unchanged, preserving its literal type.
 *
 * TypeScript checks the argument against {@link AgentDefinition}: any key outside
 * that shape is a compile error. The compiler derives identity (the agent name)
 * at compile time from `manifest.agentId` (the package name or app-root
 * basename), so do not author a `name` field.
 */
export function defineAgent<TAgent extends AgentDefinition>(
  definition: ExactDefinition<TAgent, AgentDefinition>,
): TAgent {
  return definition;
}

/**
 * Defines a custom runner that replaces eve's default AI SDK tool loop for the
 * agent.
 *
 * The runner receives eve-owned session, tool, event, mode, and runtime
 * identity context, then returns a harness step. This lets protocol-specific
 * packages provide their own execution loop without adding that protocol to
 * eve core.
 */
export function defineRunner(
  definition: Omit<PublicAgentRunnerDefinition, "type">,
): PublicAgentRunnerDefinition {
  return {
    type: "custom",
    ...definition,
  };
}
