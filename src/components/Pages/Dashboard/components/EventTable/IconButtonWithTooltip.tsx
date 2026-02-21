import clsx from "clsx";
import { IconButtonWithTooltipProps } from "../../types";
import { CustomTooltipProps } from "../../../../CustomTooltip/type";
import { useState, useMemo } from "react";
import CustomTooltip from "../../../../CustomTooltip";

const IconButtonWithTooltip: React.FC<IconButtonWithTooltipProps> = ({
    tooltip,
    children,
    onClick,
    disabled = false,
    className,
    tooltipPosition = "bottom",
    size = 16,
    wrapText = false,
    maxWidth = 220,
    lineClamp,
}) => {
    const [isHovered, setIsHovered] = useState(false);

    const tooltipProps = useMemo<CustomTooltipProps>(() => {
        if (typeof tooltip === "string") {
            return {
                label: tooltip,
                arrowPosition: tooltipPosition,
                textColor: "#66B4CC",
                wrapText,
                maxWidth,
                lineClamp,
            };
        }
        return { ...tooltip, arrowPosition: tooltipPosition, wrapText, maxWidth, lineClamp };
    }, [tooltip, tooltipPosition, wrapText, maxWidth, lineClamp]);

    const tooltipPositionClasses = useMemo(() => {
        const base = "absolute z-50 pointer-events-none";
        switch (tooltipPosition) {
            case "top": return clsx(base, "bottom-full mb-2 left-1/2 -translate-x-1/2");
            case "bottom": return clsx(base, "top-full mt-2 left-1/2 -translate-x-1/2");
            case "left": return clsx(base, "right-full mr-2 top-1/2 -translate-y-1/2");
            case "right": return clsx(base, "left-full ml-2 top-1/2 -translate-y-1/2");
            default: return clsx(base, "top-full mt-2 left-1/2 -translate-x-1/2");
        }
    }, [tooltipPosition]);

    return (
        <div className="relative inline-block">
            <button
                type="button"
                onClick={onClick}
                disabled={disabled}
                onMouseEnter={() => !disabled && setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className={clsx(
                    "flex items-center justify-center transition-all duration-150",
                    disabled ? "opacity-50 cursor-not-allowed" : "hover:opacity-90 cursor-pointer",
                    className
                )}
                style={{ width: size, height: size }}
                aria-disabled={disabled}
            >
                {children}
            </button>

            {isHovered && !disabled && (
                <div className={tooltipPositionClasses} style={{ overflow: "visible" }}>
                    <CustomTooltip {...tooltipProps} />
                </div>
            )}
        </div>
    );
};

export default IconButtonWithTooltip;
