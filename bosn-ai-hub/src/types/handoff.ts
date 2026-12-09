/**
 * Draft type boundary only. Import the canonical BOSN Handoff Envelope schema
 * from its approved source before implementing runtime validation.
 */
export interface HandoffReference {
  schemaVersion: "BOSN-HANDOFF-V1";
  correlationId: string;
  timestamp: string;
  source: string;
  target: string;
  intent: string;
  payloadRef?: string;
  advisoryOnly: true;
  requiresHumanApproval: true;
  executionAuthorized: false;
}
