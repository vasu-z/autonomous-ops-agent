export interface OpsEvent {
  type: string;
  timestamp: string;
  data: Record<string, unknown>;
}
