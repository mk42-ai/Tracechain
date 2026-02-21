import { useState } from "react";

export type StreamCallback = (data: any) => void;

export const useStreamMessage = () => {
  const [isStreaming, setIsStreaming] = useState(false);

  /**
   * Send a message and stream responses
   */
  const sendMessage = async (
    input: string,
    onMessage: StreamCallback,
    onError?: (err: any) => void
  ): Promise<{ close: () => void }> => {
    if (!input) return { close: () => {} };

    setIsStreaming(true);
    const controller = new AbortController();
    const signal = controller.signal;

    try {
      // Prepare payload
      // const payload = {...input};

      // POST request that returns a stream
      const response = await fetch(
        `https://gateway-dev.on-demand.io/chat/v1/sessions/694913da6b0c11b555ce82de/query`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: "0AA1qlnblrtro02StNqgNlQvXtrAR8BO",
          },
          body: JSON.stringify(input),
          signal,
        }
      );

      if (!response.body) throw new Error("ReadableStream not supported");

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // Split by newline, parse JSON messages
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || trimmed === "[DONE]") continue;

          try {
            const data = JSON.parse(trimmed.replace(/^data:/, "").trim());
            onMessage(data);
          } catch (err) {
            console.error("Failed to parse streamed line:", trimmed, err);
          }
        }
      }
    } catch (err) {
      if (onError) onError(err);
    } finally {
      setIsStreaming(false);
    }

    return {
      close: () => controller.abort(),
    };
  };

  return { sendMessage, isStreaming };
};
