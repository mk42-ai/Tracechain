import React from "react";
import { InputTextBoxProps } from "../types";
import { ArrowDownIcon } from "../../../Icons";
import PromotedMessagesCarousel from "./PromotedMessagesCarousel";
import StopSendButton from "./StopSendButton";

const InputTextBox: React.FC<InputTextBoxProps> = ({
  inputText,
  setInputText,
  handleSend,
  handleKeyDown,
  isSending,
  promotedMessages = [],
  showScrollButton,
  scrollToBottom,
  isStreaming,
  handleStop,
  isSessionCreating,
}) => {
  return (
    <div className="relative">
      {/* Scroll-to-bottom button */}
      {showScrollButton && scrollToBottom && (
        <div className="flex justify-center mb-3">
          <button
            onClick={scrollToBottom}
            className="ai-loader w-12 h-12  bg-glass-second rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 hover:shadow-xl transition-transform duration-200 relative"
          >
            <ArrowDownIcon className="w-6 h-6" />
            <span className="absolute w-14 h-14 rounded-full bg-gradient-linear opacity-30 blur-xl animate-pulse"></span>
          </button>
        </div>
      )}

      {/* Promoted Messages Buttons */}
      {promotedMessages.length > 0 && (
        <PromotedMessagesCarousel
          messages={promotedMessages}
          onSelect={setInputText}
        />
      )}

      {/* Text input box */}
      <div className="bg-glass mt-auto rounded-xl p-3 border border-[#1f3c447f] shadow-lg transition-colors duration-150 focus-within:border-[#3fd0dd] focus-within:ring-2 focus-within:ring-[#3fd0dd33]">
        <div className="flex items-center w-full">
          <textarea
            placeholder="Ask copilot anything..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            disabled={isSending || isStreaming || isSessionCreating}
            className="yScrollbar w-full resize-none bg-transparent outline-none text-white placeholder-gray-500 scrollbar-hide disabled:opacity-50"
          />
        </div>
        <div className="flex items-center w-full justify-between mt-3">
          <div>{/* Attachment / extra icons if needed */}</div>
          <div className="gradient-btn-wrapper w-7 h-7">
            <StopSendButton
              isStreaming={isStreaming}
              isSending={isSending}
              isSessionCreating={isSessionCreating}
              inputText={inputText}
              handleSend={handleSend}
              handleStop={handleStop}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputTextBox;
