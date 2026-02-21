export interface ValidationRule {
  test: (value: string) => boolean;
  message: string;
}

export interface InputProps {
  label: string;
  id?: string;
  name?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: string;
  autocomplete?: string;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
  readOnly?: boolean;
  validation?: ValidationRule[];
  onValidationChange?: (isValid: boolean) => void;
}
