/**
 * Draft placeholder for the BOSN shared context pack (Single Source of Truth).
 * Populate only from approved project context; do not include secrets or raw PII.
 */
export interface BosnContextPack {
  schemaVersion: string;
  correlationId: string;
  projectId: string;
  contextRefs: string[];
  advisoryOnly: true;
  requiresHumanApproval: true;
  executionAuthorized: false;
}
