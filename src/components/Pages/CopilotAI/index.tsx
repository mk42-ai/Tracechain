import MessageBox from "./MessageBox";
import { useDispatch } from "react-redux";
import { useEffect, useRef } from "react";
import InputTextBox from "./InputTextBox";
import { prePromoted } from "./constants";
import InitalContent from "./InitalContent";
import { useCopilotChat } from "./hook/useCopilotChat";
import { useCopilotSession } from "./hook/useCopilotSession";
import { useScrollToBottomButton } from "./hook/useScrollToBottomButton";
import TooltipButton from "../../TooltipButton";
import { EraseIcon } from "../../Icons";
import { API_KEY, API_URL } from "../../../constants";
import { resetCopilot, setMessages } from "../../../store/slices/copilotSlice";

const CopilotAIComponent = () => {
  const dispatch = useDispatch();
  const {
    hasMessages,
    inputText,
    setInputText,
    handleSend,
    handleKeyDown,
    isSending,
    messages,
    isStreaming,
    handleStop,
  } = useCopilotChat();

  const { isSessionCreating, createChatSession, sessionId } =
    useCopilotSession();

  const containerRef = useRef<HTMLDivElement>(null);
  const { showScrollButton, scrollToBottom } = useScrollToBottomButton({
    containerRef,
    isStreaming,
    isSending: isSending || isSessionCreating,
  });

  // Auto scroll on new messages
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, isSending, isStreaming]);

  const handleNewSession = async () => {
    // Clear current session messages
    dispatch(resetCopilot());
    handleStop();
    // Create new session and store sessionId in Redux
    await createChatSession();
  };

  const handleClearSessionMessages = async () => {
    if (!sessionId) {
      console.error("No sessionId available");
      return;
    }

    handleStop();

    try {
      const response = await fetch(
        `${API_URL}/chat/v1/sessions/${sessionId}/messages`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            apikey: API_KEY,
          },
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to clear chat session messages.";

        try {
          const errorBody = await response.json();
          if (errorBody?.message) {
            errorMessage = errorBody.message;
          }
        } catch {
          // ignore JSON parse failure
        }

        throw new Error(errorMessage);
      }

      dispatch(setMessages([]));
      setInputText("");
    } catch (error) {
      console.error("Failed to clear session messages:", error);
    }
  };

  return (
    <div className="relative z-10 w-full h-screen flex flex-col">
      {/* Sticky top section */}
      {hasMessages &&  (
        <div className="mt-5 mr-5 sticky top-0 z-20 flex items-center space-x-2 border-b border-[#1f3c447f] py-3">
          <div className="flex justify-between w-full gap-2">
            {/* Button */}
            <button
              onClick={handleNewSession}
              disabled={isSessionCreating || isStreaming}
              className="gradient-btn-wrapper hover-white-effect transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="gradient-btn w-8 h-8 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </div>
            </button>

            {/* <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            {createPortal(
              <CustomTooltip label="New Session" arrowPosition="bottom" />,
              document.body
            )}
          </div> */}
          </div>
          <TooltipButton
            tooltipContent="Clear"
            position="bottom"
            onClick={handleClearSessionMessages}
            disabled={isSessionCreating || isStreaming}
            className="gradient-btn-wrapper hover-white-effect transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="gradient-btn w-8 h-8 flex items-center justify-center">
              <EraseIcon className="h-5 w-5 text-white" />
            </div>
          </TooltipButton>
        </div>)}

      <div ref={containerRef} className="flex-1 yScrollbar px-6 py-6">
        {!hasMessages && <InitalContent />}
        {hasMessages && (
          <MessageBox messages={messages} isSending={isStreaming} />
        )}
      </div>

      <div className="px-6 pb-6">
        <InputTextBox
          inputText={inputText}
          setInputText={(value) => {
            if (typeof value === "function") {
              setInputText(value(inputText));
            } else {
              setInputText(value);
            }
          }}
          handleSend={handleSend}
          handleKeyDown={handleKeyDown}
          isSending={isSending || isSessionCreating}
          promotedMessages={prePromoted}
          showScrollButton={showScrollButton}
          scrollToBottom={scrollToBottom}
          isStreaming={isStreaming}
          handleStop={handleStop}
          isSessionCreating={isSessionCreating}
        />
      </div>
    </div>
  );
};

export default CopilotAIComponent;
