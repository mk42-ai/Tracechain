interface ToggleProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

const Toggle = ({ checked, onChange, className = "", disabled = false, ariaLabel = "toggle" }: ToggleProps) => {
  return (
    <label className={`relative inline-flex items-center cursor-pointer ${disabled ? "opacity-60 cursor-not-allowed" : ""} ${className}`}>
      <input
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        aria-label={ariaLabel}
      />
      <div className={`w-10 h-5 rounded-full transition ${checked ? "bg-[#2D7186]" : "bg-[#2F2F2F]"}`}>
        <div className={`w-5 h-5 bg-[#FDFDFD] rounded-full transform transition ${checked ? "translate-x-5" : "translate-x-0"}`} />
      </div>
    </label>
  );
};

export default Toggle;
