export interface CustomTooltipProps {
  label: string;
  borderColor?: string;
  backgroundColor?: string;
  textColor?: string;
  showArrow?: boolean;
  arrowPosition?: "top" | "bottom" | "left" | "right";
  wrapText?: boolean | "soft" | "hard";
  maxWidth?: number;
  lineClamp?: number;
}
