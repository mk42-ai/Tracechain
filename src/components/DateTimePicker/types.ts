export type PickerMode = "date" | "time" | "datetime";

export interface DateTimePickerProps {
  mode?: "date" | "time" | "datetime-local";
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  showApplyButton?: boolean;
}

export interface DateTimePickerHandle {
  open: () => void;
  close: () => void;
}
