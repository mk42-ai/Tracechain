import clsx from "clsx";

import TooltipButtonProps from "./types";
import Tooltip from "../Tooltip";

const TooltipButton = ({
  id,
  children,
  tooltipContent,
  onClick,
  className,
  tooltipClassName,
  clickable = false,
  disabled = false,
  position = "bottom",
  type = "button",
}: TooltipButtonProps) => {
  return (
    <Tooltip
      tooltipContent={tooltipContent}
      place={position}
      clickable={clickable}
      className={clsx(tooltipClassName)}
    >
      <button
        className={clsx(
          "inline-flex items-center justify-center transition-opacity",
          disabled ? "cursor-not-allowed opacity-50" : "hover:opacity-90",
          className
        )}
        id={id}
        onClick={onClick}
        disabled={disabled}
        type={type}
      >
        {children}
      </button>
    </Tooltip>
  );
};

export default TooltipButton;
