import { json } from "@codemirror/lang-json";
import CodeMirror from "@uiw/react-codemirror";
import { AIMessageIcon, CopyIcon } from "../../../../Icons";
import {
  ExecutePlugin,
  RetrievedPlugin,
  TStatusLogsStatusType,
} from "../../utils/types";
import clsx from "clsx";
import Tooltip from "../../../../Tooltip";
import { copyToClipboard } from "../../../../../utils/copyToClipboard";

type Props = {
  plugin: ExecutePlugin | RetrievedPlugin;
  statusType: TStatusLogsStatusType;
  isTooltip?: boolean;
};

const Plugin: React.FC<Props> = ({ plugin, statusType, isTooltip = true }) => {
  return (
    <div
      className={clsx(
        "w-min whitespace-nowrap rounded px-2 py-1 text-xs transition-all",
        !plugin.statusCode &&
          "border text-white !border-[#5D5D5D] bg-neutral-200 dark:bg-neutral-600 hover:border-[#5D5D5D] hover:bg-[#5D5D5D]",
        plugin.statusCode && plugin.statusCode >= 200 && plugin.statusCode < 400
          ? "border border-[#0d6f5b] bg-[#adedd5] dark:bg-[#052923] text-[#0d6f5b] dark:text-[#5ed8b2] hover:bg-[#0d6f5b] hover:text-neutral-50"
          : "border border-red-700 bg-red-900",
        statusType === "executing" &&
        "border border-[#0d6f5b]! bg-[#adedd5] dark:bg-[#052923]! text-[#0d6f5b] dark:text-[#5ed8b2]! hover:bg-[#0d6f5b]! hover:text-neutral-50"
          // "border-yellow-800 bg-yellow-600 dark:bg-yellow-950 text-yellow-100 hover:border-yellow-800 hover:bg-yellow-800 hover:text-neutral-50"
      )}
    >
      <Tooltip
        className={clsx(
          "hideScrollBar max-w-[500px] bg-neutral-800 !opacity-100",
          !isTooltip && "hidden"
        )}
        place="top"
        clickable
        tooltipContent={
          <div>
            <div className="mb-3 flex items-center justify-between border-b border-neutral-600 pb-2">
              <AIMessageIcon className="h-8 w-8 text-black dark:text-white" />
              <button
                className="cursor-pointer"
                onClick={() => copyToClipboard(JSON.stringify(plugin, null, 2))}
              >
                <CopyIcon className="h-5 w-5 text-black dark:text-white dark:hover:text-[#3fd0dd]" />
              </button>
            </div>
            <div className="relative">
              <CodeMirror
                editable={false}
                value={JSON.stringify(plugin, null, 2)}
                height="170px"
                width={"100%"}
                extensions={[json()]}
                theme="dark"
                lang="json"
                className="overflow-auto whitespace-pre-wrap break-words rounded-md !bg-white dark:!bg-black"
              />
            </div>
          </div>
        }
      >
        {plugin.name}
      </Tooltip>
    </div>
  );
};

export default Plugin;
