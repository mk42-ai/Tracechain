import { TooltipProps } from "./types";

import { useEffect, useId, useState } from "react";
import { Tooltip as ReactTooltip } from "react-tooltip";
import clsx from "clsx";

const Tooltip = ({
  children,
  place = "left",
  className,
  className2,
  clickable = false, // Changed default to false
  tooltipContent,
}: TooltipProps) => {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);

  const handleMouseEnter = () => {
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const tooltipElement = document.getElementById(id);
      const triggerElement = document.querySelector(
        `[data-tooltip-id="${id}"]`
      );

      if (
        isOpen &&
        tooltipElement &&
        triggerElement &&
        !tooltipElement.contains(event.target as Node) &&
        !triggerElement.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [id, isOpen]);

  return (
    <span
      data-tooltip-id={id}
      className={clsx("relative inline-flex items-center", className2)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      <ReactTooltip
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        openEvents={{ mouseenter: true }}
        closeEvents={{ mouseleave: true }}
        clickable={clickable}
        id={id}
        place={place}
        border="1px solid #3f3f46"
        className={clsx(
          "yScrollbar !fixed !z-[100] h-fit max-h-[15rem] w-fit max-w-[25rem] !overflow-x-hidden !rounded-[0.625rem] !bg-white !p-2 !text-sm !font-light  !backdrop-blur-xl dark:!bg-black",
          className,
          !className && "!text-neutral-600 dark:!text-neutral-200"
        )}
      >
        {tooltipContent}
      </ReactTooltip>
    </span>
  );
};

export default Tooltip;
