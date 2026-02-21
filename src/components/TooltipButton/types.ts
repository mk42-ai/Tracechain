import { MouseEvent, ReactNode } from "react";

export interface TooltipButtonProps {
  id?: string;
  children: ReactNode;
  tooltipContent: string | ReactNode;
  onClick?: (e?: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  tooltipClassName?: string;
  clickable?: boolean;
  disabled?: boolean;
  position?: "top" | "bottom" | "left" | "right";
  type?: "button" | "submit" | "reset";
}

export default TooltipButtonProps;
