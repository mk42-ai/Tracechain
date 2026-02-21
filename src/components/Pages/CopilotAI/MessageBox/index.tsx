import React from "react";
import { MessageBoxProps } from "../types";
import { AIMessageIcon, UserMessageIcon } from "../../../Icons";
import Step from "./StatusLogs";
import { StatusLogType } from "../utils/types";
import { MarkdownRenderer } from "./MarkdownRedndered";
import Loader from "../../../Loader";

const MessageBox: React.FC<MessageBoxProps> = ({ messages, isSending }) => {
  // Filter out null/undefined messages and validate they have required properties
  const validMessages = messages.filter(
    (msg) => msg && msg.id && msg.author && typeof msg.author === "string"
  );

  return (
    <div className="flex flex-col gap-6">
      {validMessages.map((msg) => (
        <div key={msg.id} className="flex flex-col gap-2">
          {msg.author === "user" && (
            <div className="bg-gradient-linear-reverse self-end w-full max-w-full p-4 rounded-xl wrap-break-word border border-[#1f3c447f] shadow-lg border hover:border-[#3fd0dd] transition-colors duration-150">
              <div className="flex items-center justify-end space-x-3">
                <span className="text-[15px] font-sohne font-normal leading-6 text-[#CECECE] wrap-break-word">
                  {msg.message}
                </span>
                <div className="shrink-0 w-5 h-5">
                  <UserMessageIcon className="w-full h-full" />
                </div>
              </div>
            </div>
          )}

          {msg.author === "bot" && (
            <div className="self-start w-full max-w-full ai-message">
              {!!msg.statusLogs?.length && (
                <div className={"py-4"}>
                  {msg?.statusLogs?.map((step, index) => (
                    <Step key={index} step={step as StatusLogType} />
                  ))}
                </div>
              )}

              {msg.message && (
                <div className="rounded-xl shadow-lg p-4">
                  <div className="flex items-start">
                    <div className="shrink-0 w-6 h-6 mt-1">
                      <AIMessageIcon className="w-full h-full" />
                    </div>
                    {msg.message && (
                      <div className="ml-3 w-full text-[#CECECE]">
                        <MarkdownRenderer content={msg.message} />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
      {isSending && <Loader className="justify-items-start pl-12.5" />}
    </div>
  );
};

export default MessageBox;