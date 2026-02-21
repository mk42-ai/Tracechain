import { FC, useState } from "react";
import { StatusLogType } from "../../utils/types";
import clsx from "clsx";
import Plugin from "./Plugin";
import { ChevronIcon } from "../../../../Icons";

type Props = {
  step: StatusLogType;
};

const Step: FC<Props> = ({ step }) => {
  const [isCollapsed, setIsCollapsed] = useState(false); // State to handle collapse/expand

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const hasContent =
    !!step.retrievedAgents?.length ||
    !!step?.stepQuery ||
    !!step.executedAgents?.length;

  return (
    <div className={"mb-2 flex gap-1 pl-4 last-of-type:mb-0"}>
      <div
        className={clsx(
          "my-1.5 w-1.5 border-b border-l border-t border-[#66B4CC]",
          !hasContent && "border-none"
        )}
      ></div>
      <div>
        <div onClick={toggleCollapse} className="cursor-pointer space-y-1">
          <div className="flex gap-1">
            {hasContent ? (
              <span
                className={clsx(
                  "flex h-4 items-center text-white [&_svg]:size-3",
                  isCollapsed && "rotate-180"
                )}
              >
                <ChevronIcon />
              </span>
            ) : (
              <div className={"h-4 w-3"} />
            )}
            <span className={clsx("text-sm text-[#66B4CC]")}>
              {step.statusMessage}
            </span>
          </div>
        </div>
        {!isCollapsed && (
          <div className="space-y-1 pl-4">
            {step?.stepQuery && (
              <div className={"text-sm text-[#8D8D8D]"}>
                {step?.stepQuery}
              </div>
            )}
            {!!step.executedAgents?.length && (
              <div className="flex flex-wrap items-center gap-2">
                {step.executedAgents.map((plugin, index) => (
                  <Plugin
                    plugin={plugin}
                    key={index}
                    statusType={step.statusType}
                  />
                ))}
              </div>
            )}
            {!!step.retrievedAgents?.length && (
              <div className="flex flex-wrap items-center gap-2">
                {step?.retrievedAgents?.map((plugin, index) => (
                  <Plugin
                    plugin={plugin}
                    key={index}
                    statusType={step.statusType}
                  />
                ))}
              </div>
            )}
            {/* {!!step.stepExecutionOutput?.pluginName && (
              <Status plugin={step.stepExecutionOutput} />
            )} */}
          </div>
        )}
      </div>
    </div>
  );
};

export default Step;
