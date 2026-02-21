import { ReactNode } from "react";

export interface Props {
  fallback?: ReactNode;
  children: ReactNode;
}

export interface State {
  hasError: boolean;
  error?: Error;
  resetKey: number;
}
