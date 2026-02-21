export interface SettingsTableRow {
  id: string;
  time: string;
  user: string;
  apiKey: string;
  ip: string;
  endpoint: string;
  method: string;
  resultCode: string;
  resultTone: "success" | "error" | "throttle";
}

export interface SettingsTableProps {
  title?: string;
  data: SettingsTableRow[];
  headers: string[];
}

export interface RequestDetailsData {
  selectedKey: string;
  apiKeyMasked: string;
  environment: string;
  createdAt: string;
  lastUsed: string;
  lastUsedContext: string;
  owner: string;
  scopes: string[];
  auditTrail: string;
}