export const toastTheme = {
  style: {
    background: "#0E1418",
    color: "#E6E6E6",
    border: "1px solid #2D7186",
  },
  progressStyle: { background: "#2D7186" },
  iconTheme: { primary: "#2D7186", secondary: "#0E1418" },
};

export const prePromoted = ["Fetch all recorded events filtered by the event type GPU_METRICS.", "Retrieve the blockchain details for all batches and generate a consolidated PDF report", "Please retrieve the blockchain details for all batches that have been recently anchored", "Retrieve all event details associated with the agentId plugin-1735471860", "Retrieve all events that have not been anchored yet"];

type Env = "development" | "production";

export const PLUGIN_IDS_BY_ENV: Record<Env, string[]> = {
  // development: ["plugin-1765737399", "plugin-1766410536"],
  development: ["plugin-1766482296", "plugin-1766489924"],
  production: ["plugin-1766482296", "plugin-1766489924"],
};

export const APP_ENV = import.meta.env.MODE as Env;

export const EXPIRY_MS = 24 * 60 * 60 * 1000; // 24 hours
