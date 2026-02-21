import { ReactNode, HTMLAttributes } from "react";

export interface TooltipProps extends HTMLAttributes<HTMLElement> {
  className?: string;
  className2?: string;
  place?: 'top' | 'right' | 'bottom' | 'left';
  children: ReactNode;
  clickable?: boolean;
  closeEvents?: object;
  tooltipContent?: ReactNode | string;
  delayedClose?: boolean;
}