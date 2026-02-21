import {
  // APIIcon,
  BatchHistoryIcon,
  CopilotAIIcon,
  DashboardIcon,
  LockIcon,
  // SettingsIcon,
} from "../components/Icons";

export const SIDEBAR_ITEMS = [
  {
    key: "dashboard",
    label: "Dashboard",
    route: "/",
    icon: DashboardIcon,
    section: "platform",
  },
  {
    key: "copilot",
    label: "Copilot AI",
    route: "/copilot",
    icon: CopilotAIIcon,
    section: "platform",
  },
  {
    key: "batches",
    label: "Batches",
    route: "/batches",
    icon: BatchHistoryIcon,
    section: "platform",
  },
  // {
  //   key: "api",
  //   label: "API Keys",
  //   route: "/api",
  //   icon: APIIcon,
  //   section: "settings",
  // },
  {
    key: "accessLogs",
    label: "Access Logs",
    route: "/access-logs",
    icon: LockIcon,
    section: "settings",
  },
  // {
  //   key: "settings",
  //   label: "Settings",
  //   route: "/settings",
  //   icon: SettingsIcon,
  //   section: "settings",
  // },
];
