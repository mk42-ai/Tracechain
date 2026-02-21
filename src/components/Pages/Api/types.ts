export interface ApiTableRow {
  id: string;
  keyName: string;
  keyValue: string;
  status: "active" | "restricted" | "revoked";
  scopes: string[];
  lastUsed: string;
}

export interface ApiTableProps {
  title?: string;
  data: ApiTableRow[];
  headers: string[];
}

export interface KeyDetailsData {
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
