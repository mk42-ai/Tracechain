import { useEffect, useState, useCallback } from "react";
import { UseScrollToBottomButtonProps } from "../types";

export const useScrollToBottomButton = ({
  containerRef,
  isStreaming,
  isSending,
}: UseScrollToBottomButtonProps) => {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [atBottom, setAtBottom] = useState(true);

  const scrollToBottom = useCallback(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [containerRef]);

  // Monitor scroll position
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const isAtBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight < 50;
      setAtBottom(isAtBottom);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [containerRef]);

  // Show/hide scroll button safely
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateShowButton = () => {
      const hasScroll = container.scrollHeight > container.clientHeight;
      const canShow = hasScroll && !isStreaming && !isSending && !atBottom;
      setShowScrollButton(canShow);
    };

    const frame = requestAnimationFrame(updateShowButton);
    return () => cancelAnimationFrame(frame);
  }, [containerRef, isStreaming, isSending, atBottom]);

  return { showScrollButton, scrollToBottom };
};
