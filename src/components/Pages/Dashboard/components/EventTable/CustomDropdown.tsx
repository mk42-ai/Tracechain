import React, { useState, useRef, useEffect } from "react";
import Loader from "../../../../Loader";
import { CustomDropdownProps } from "../../types";

const CustomDropdown: React.FC<CustomDropdownProps> = ({
    label,
    value,
    onChange,
    options,
    disabled = false,
    loading = false,
    loadingMore = false,
    scrollRef,
    handleLoadMore,
}) => {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const selectedOptionRef = useRef<HTMLDivElement | null>(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Scroll to selected option when dropdown opens
    useEffect(() => {
        if (open && selectedOptionRef.current) {
            selectedOptionRef.current.scrollIntoView({
                block: "center",
                behavior: "auto",
            });
        }
    }, [open]);

    const selectedLabel = options.find(opt => opt.value === value)?.label;

    return (
        <div className="py-2 px-3" ref={dropdownRef}>
            <div className="mb-1">
                <span className="text-[12px] font-sohne font-normal leading-5 text-[#CECECE]">
                    {label}
                </span>
            </div>

            <div
                className={`relative w-full ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                    }`}
                onClick={() => !disabled && setOpen(prev => !prev)}
            >
                {/* Selected Value */}
                <div className={`w-full h-7 border border-[#6D6D6D] rounded-sm px-2 flex items-center justify-between text-[12px] font-sohne font-normal leading-5 text-[#CECECE] transition-all duration-200 ease-out
                    ${disabled ? "" : `hover:border-[#66B4CC] focus-within:border-[#66B4CC] focus-within:ring-1 focus-within:ring-[#66B4CC]/40`}`}
                    tabIndex={disabled ? -1 : 0}
                    onKeyDown={(e) => {
                        if (!disabled && (e.key === "Enter" || e.key === " ")) {
                            setOpen(prev => !prev);
                            e.preventDefault();
                        }
                    }}
                >
                    <span>{selectedLabel || "Select"}</span>
                    <svg className={`w-4 h-4 transition-all duration-200 ${open ? "rotate-180 text-[#66B4CC]" : "text-[#CECECE]"}`}
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M4.66699 9.99996L8.00033 13.3333L11.3337 9.99996M4.66699 5.99996L8.00033 2.66663L11.3337 5.99996"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>

                {/* Dropdown Options */}
                {open && (
                    <div
                        ref={scrollRef}
                        className="absolute z-10 mt-1 w-full bg-black bg-glass border border-[#6D6D6D]
                                   rounded-lg shadow-lg max-h-60 overflow-y-auto yScrollbar"
                        onScroll={(e) => {
                            if (handleLoadMore) handleLoadMore(e);
                        }}
                    >
                        {loading && (
                            <div className="flex items-center justify-center px-3 py-2 text-[12px] font-sohne text-[#CECECE]">
                                Loading...
                            </div>
                        )}

                        {!loading && options.length > 0 ? (
                            options.map(option => {
                                const isSelected = option.value === value;

                                return (
                                    <div
                                        key={option.value}
                                        ref={isSelected ? selectedOptionRef : null}
                                        className={`px-3 py-2 text-[12px] font-sohne text-[#CECECE]
                                            hover:bg-[#2D7186]/30
                                            ${isSelected
                                                ? "bg-[#2D7186]/50 font-semibold"
                                                : ""
                                            }`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onChange(option.value);
                                            setOpen(false);
                                        }}
                                    >
                                        {option.label}
                                    </div>
                                );
                            })
                        ) : (
                            !loading && (
                                <div className="px-3 py-2 text-[12px] font-sohne text-[#8A8A8A] cursor-default">
                                    No items available
                                </div>
                            )
                        )}

                        {loadingMore && (
                            <div className="flex items-center justify-center py-2">
                                <Loader className="items-center justify-center" />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomDropdown;
