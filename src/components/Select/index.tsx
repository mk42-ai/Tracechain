interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  label: string;
  value: string;
  options: SelectOption[];
  onChange?: (value: string) => void;
  placeholder?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  className?: string;
  labelClassName?: string;
  selectClassName?: string;
}

const Select = ({
  label,
  value,
  options,
  onChange,
  placeholder,
  id,
  name,
  disabled = false,
  className = "",
  labelClassName = "",
  selectClassName = "",
}: SelectProps) => {
  const selectId = id || name || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label
        htmlFor={selectId}
        className={`text-[13px] font-sohne font-medium leading-5 text-[#CECECE] ${labelClassName}`}
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          name={name || selectId}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.value)}
          className={`w-full appearance-none bg-[#0E1418] border border-[#2A4048] text-[#A5B7C0] rounded-md px-3 py-2 text-[13px] font-sohne font-normal leading-5 outline-none focus:border-[#66B4CC] ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} ${selectClassName}`}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#5F7681]">⌄</span>
      </div>
    </div>
  );
};

export type { SelectOption };
export default Select;
