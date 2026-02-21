import { toast } from "react-toastify";

export const copyToClipboard = (text: string, messageInfo?: string) => {
  if (!navigator.clipboard || !navigator.clipboard.writeText || !text) {
    toast.error("Clipboard API is not supported in this browser.");
    return;
  }

  navigator.clipboard
    .writeText(text)
    .then(() => {
      toast.info(`${messageInfo || "Text"} is copied to clipboard`);
    })
    .catch((error) => {
      toast.error(
        "Error copying text to clipboard:",
        error.message || "An error occurred."
      );
    });
};
