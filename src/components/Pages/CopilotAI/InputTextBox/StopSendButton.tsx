import React from "react";
import { StopSendButtonProps } from "../types";
import { ChatArrowIcon, StopChatIcon } from "../../../Icons";

const StopSendButton: React.FC<StopSendButtonProps> = ({
    isStreaming,
    isSending,
    isSessionCreating,
    inputText,
    handleSend,
    handleStop,
}) => {
    const onClick = () => {
        if (isStreaming || isSending) {
            handleStop();
        } else {
            handleSend();
        }
    };

    return (
        <button
            onClick={onClick}
            disabled={isSessionCreating || (!isStreaming && !isSending && !inputText.trim())}
            className="gradient-btn w-7 h-7 flex items-center justify-center transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isStreaming || isSending ? (
                <StopChatIcon className="text-[#66B4CC]" />
            ) : (
                <ChatArrowIcon className="text-[#66B4CC]" />
            )}
        </button>
    );
};

export default StopSendButton;
