import React, { useState, useRef, useEffect } from "react";
import { EventMetadata, RenderMetadataProps } from "../../types";
import CustomTooltip from "../../../../CustomTooltip";
import { getArrayItemTitle, isEmptyValue, isPlainObject } from "../../constants";


const RenderMetadata: React.FC<RenderMetadataProps> = ({
    data,
    path = "",
    onChange,
    editMode,
    DataType,
    depth = 0,
    omitKeys = [],
}) => {
    const [expandedFields, setExpandedFields] = useState<Record<string, boolean>>({});
    const [focusedFields, setFocusedFields] = useState<Record<string, boolean>>({});
    const wrapperRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setExpandedFields({});
                setFocusedFields({});
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (!isPlainObject(data)) return null;

    const descriptorFields = [""];

    const renderValue = (key: string, value: unknown, currentPath: string) => {
        const isExpanded = expandedFields[currentPath] || false;
        const isFocused = focusedFields[currentPath] || false;
        const displayValue =
            isPlainObject(value) || Array.isArray(value)
                ? JSON.stringify(value, null, 2)
                : value ?? "";

        const fieldId = `field-${currentPath.replace(/[.[\]]/g, "-")}`;

        return (
            <div key={currentPath} className="flex flex-col gap-1 relative">
                <div className="flex items-center justify-between gap-2">
                    <div className={`text-[12px] font-sohne capitalize ${descriptorFields.includes(key) ? "text-[#7FAFC0]" : "text-[#CECECE]"
                        }`}>
                        {key}
                    </div>

                    {key === "query" ? (
                        <div className="relative w-50">
                            <textarea
                                id={fieldId}
                                name={currentPath}
                                value={displayValue as string}
                                readOnly={!editMode}
                                onChange={(e) => {
                                    try {
                                        const parsed = JSON.parse(e.target.value);
                                        onChange(currentPath, parsed);
                                    } catch {
                                        onChange(currentPath, e.target.value);
                                    }
                                }}
                                rows={isExpanded ? Math.max(displayValue.toString().split("\n").length, 3) : 3}
                                className={`
                                    w-full text-[12px] font-sohne font-normal leading-5 yScrollbar
                                    px-2 py-1 rounded-sm resize-none
                                    ${!isExpanded ? "line-clamp-3 overflow-hidden mb-1" : ""}
                                    ${editMode
                                        ? "text-[#5D5D5D] border border-[#6D6D6D]/40 mb-1 focus:text-[#66B4CC] focus:outline-none focus:border-[#66B4CC]"
                                        : DataType === "modal"
                                            ? "text-[#5D5D5D] border border-[#6D6D6D] cursor-not-allowed pointer-events-none"
                                            : "text-[#5D5D5D]/60 border border-[#6D6D6D]/40 cursor-not-allowed pointer-events-none"
                                    }
                                `}
                                onFocus={() =>
                                    setFocusedFields((prev) => ({ ...prev, [currentPath]: true }))
                                }
                            />

                            {!isExpanded && isFocused && (
                                <div
                                    className="absolute left-1/2 transform -translate-x-1/2 top-full mt-1 z-20"
                                    onMouseDown={(e) => e.preventDefault()}
                                >
                                    <div
                                        className="cursor-pointer"
                                        onClick={() => {
                                            setExpandedFields((prev) => ({ ...prev, [currentPath]: true }));
                                            setFocusedFields((prev) => ({ ...prev, [currentPath]: false }));
                                        }}
                                    >
                                        <CustomTooltip label="View full query" arrowPosition="bottom" />
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <input
                            id={fieldId}
                            name={currentPath}
                            type="text"
                            value={displayValue as string | number}
                            readOnly={!editMode}
                            onChange={(e) => onChange(currentPath, e.target.value)}
                            onFocus={() =>
                                setFocusedFields((prev) => ({ ...prev, [currentPath]: true }))
                            }
                            className={`
                                w-50 text-[12px] font-sohne font-normal leading-5
                                px-2 py-1 rounded-sm autofill-focus
                                ${editMode
                                    ? "text-[#5D5D5D] border border-[#6D6D6D]/40 focus:text-[#66B4CC] focus:outline-none focus:border-[#66B4CC]"
                                    : DataType === "modal"
                                        ? "text-[#5D5D5D] border border-[#6D6D6D] cursor-not-allowed pointer-events-none"
                                        : "text-[#5D5D5D]/60 border border-[#6D6D6D]/40 cursor-not-allowed pointer-events-none"
                                }
                            `}
                        />
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="render-metadata space-y-2" ref={wrapperRef}>
            {Object.entries(data).map(([key, value]) => {
                if (omitKeys.includes(key)) return null;

                const currentPath = path ? `${path}.${key}` : key;

                if (!editMode && isEmptyValue(value)) return null;

                if (isPlainObject(value) || Array.isArray(value)) {
                    const visibleEntries = Object.entries(value as Record<string, unknown>).filter(
                        ([, v]) => editMode || !isEmptyValue(v)
                    );
                    if (!editMode && visibleEntries.length === 0 && !Array.isArray(value)) return null;

                    if (Array.isArray(value)) {
                        return (
                            <div key={currentPath} className="pl-3 border-l border-[#2D7186]/40 space-y-2">
                                {depth > 0 && (
                                    <div className="text-[12px] font-semibold text-[#8D8D8D]">{key}</div>
                                )}

                                {value.map((v, idx) => {
                                    // Pass idx to getArrayItemTitle
                                    const title = getArrayItemTitle(key, v, idx);

                                    return (
                                        <div key={`${currentPath}[${idx}]`} className="pl-2 border-l border-[#2D7186]/30">
                                            {title && (
                                                <div className="text-[11px] font-medium text-[#7FAFC0] mb-1">{title}</div>
                                            )}
                                            <RenderMetadata
                                                data={v as EventMetadata}
                                                path={`${currentPath}[${idx}]`}
                                                onChange={onChange}
                                                editMode={editMode}
                                                DataType={DataType}
                                                depth={depth + 1}
                                                omitKeys={depth === 0 ? descriptorFields : []}
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                        );
                    }

                    return (
                        <div key={currentPath} className="pl-3 border-l border-[#2D7186]/40">
                            {depth > 0 && (
                                <div className="text-[12px] font-semibold text-[#8D8D8D]">{key}</div>
                            )}
                            <RenderMetadata
                                data={value as EventMetadata}
                                path={currentPath}
                                onChange={onChange}
                                editMode={editMode}
                                DataType={DataType}
                                depth={depth + 1}
                                omitKeys={omitKeys}
                            />
                        </div>
                    );
                }

                return renderValue(key, value, currentPath);
            })}
        </div>
    );
};

export default RenderMetadata;
