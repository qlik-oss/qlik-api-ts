import type { EngineSessionState } from "../../types/websocket-events";

/**
 * Narrows the `qSessionState` reported by the engine in the `OnConnected` notification.
 * Returns undefined for anything that is not a known value.
 */
export function toEngineSessionState(value: unknown): EngineSessionState | undefined {
  return value === "SESSION_CREATED" || value === "SESSION_ATTACHED" ? value : undefined;
}
