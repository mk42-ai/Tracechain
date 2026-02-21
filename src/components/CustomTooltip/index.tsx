import { CustomTooltipProps } from "./type";
import clsx from "clsx";

const CustomTooltip: React.FC<CustomTooltipProps> = ({
  label,
  borderColor = "#66B4CC",
  backgroundColor = "#121212",
  textColor = "#CECECE",
  showArrow = true,
  arrowPosition = "bottom",
  wrapText = false,
  maxWidth = 220,
  lineClamp,
}) => {
  const getArrowStyles = () => {
    const arrowSize = 6;
    switch (arrowPosition) {
      case "top":
        return { position: "absolute" as const, bottom: `-${arrowSize}px`, left: "50%", transform: "translateX(-50%)" };
      case "bottom":
        return { position: "absolute" as const, top: `-${arrowSize}px`, left: "50%", transform: "translateX(-50%)" };
      case "left":
        return { position: "absolute" as const, right: `-${arrowSize}px`, top: "50%", transform: "translateY(-50%)" };
      case "right":
        return { position: "absolute" as const, left: `-${arrowSize}px`, top: "50%", transform: "translateY(-50%)" };
    }
  };

  const arrowPaths = {
    top: "M6 6L9 0H3L6 6Z",
    bottom: "M6 0L9 6H3L6 0Z",
    left: "M6 6L0 3V9L6 6Z",
    right: "M0 6L6 3V9L0 6Z",
  };

  return (
    <div className="relative flex flex-col items-center">
      <div
        className={clsx(
          "text-center px-2 py-1.5 rounded text-[9px] font-sohne leading-3",
          wrapText === false
            ? "whitespace-nowrap"
            : wrapText === "soft"
              ? "break-words whitespace-normal"
              : "break-all whitespace-normal",
          lineClamp ? `line-clamp-${lineClamp}` : ""
        )}
        style={{
          maxWidth: Math.min(maxWidth, window.innerWidth - 16),
          backgroundColor,
          borderColor,
          color: textColor,
          borderWidth: "0.8px",
          borderStyle: "solid",
          boxShadow: "0 4px 6px -1px rgba(0,0,0,0.3), 0 2px 4px -1px rgba(0,0,0,0.2)",
          wordWrap: wrapText ? "break-word" : "normal",
          overflowWrap: wrapText ? "break-word" : "normal",
        }}
      >
        {label}
      </div>

      {showArrow && (
        <svg style={getArrowStyles()} width="12" height="12" viewBox="0 0 12 12">
          <path d={arrowPaths[arrowPosition]} fill={backgroundColor} stroke={borderColor} strokeWidth="0.8" />
        </svg>
      )}
    </div>
  );
};

export default CustomTooltip;
