import { useState } from "react";
import { InputProps } from "./types";

const Input = ({
    label,
    id,
    name,
    type = "text",
    placeholder,
    value,
    onChange,
    leftIcon,
    rightIcon,
    autocomplete,
    className = "",
    validation = [],
    onValidationChange,
    labelClassName = "",
    inputClassName = "",
    readOnly = false,
}: InputProps) => {
    const [error, setError] = useState("");

    const inputId = id || name || label?.toLowerCase().replace(/\s+/g, "-");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        let valid = true;

        for (const rule of validation) {
            if (!rule.test(val)) {
                setError(rule.message);
                valid = false;
                break;
            } else {
                setError("");
            }
        }

        if (onValidationChange) onValidationChange(valid);
        if (onChange) onChange(e);
    };

    return (
        <div className={`w-full ${className}`}>
            <label
                htmlFor={inputId}
                className={`block mb-3 text-[14px] font-sohne font-normal leading-4 text-[#66B4CC] dark:text-[#66B4CC] ${labelClassName}`}
            >
                {label}
            </label>
            <div className="relative flex items-center">
                {leftIcon && <span className="absolute left-3">{leftIcon}</span>}
                <input
                    id={inputId}
                    name={name || inputId}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={handleChange}
                    autoComplete={autocomplete || "off"}
                    readOnly={readOnly}
                    className={`${leftIcon ? "pl-10" : ""} ${rightIcon ? "pr-10" : ""} w-full h-11 px-3 py-2 rounded-md border bg-transparent border-[#282828] text-[14px] text-[#5D5D5D] focus:outline-none focus:ring-0 ${inputClassName}`}
                />
                {rightIcon && <span className="absolute right-3 cursor-pointer select-none">{rightIcon}</span>}
            </div>
            {error && <p className="text-[12px] font-sohne font-normal leading-6 text-[#FF6B6B] mt-1">{error}</p>}
        </div>
    );
};

export default Input;
