import React, {
    useEffect,
    useRef,
    useState,
    forwardRef,
    useImperativeHandle,
} from "react";
import { createPortal } from "react-dom";
import { CalenderIcon, TimeCalenderIcon } from "../Icons";
import { DateTimePickerProps, DateTimePickerHandle } from "./types";
import { DAYS, useCalendar } from "../Pages/Batches/components/DateRangeFilter/useCalendar";

const DateTimePicker = forwardRef<DateTimePickerHandle, DateTimePickerProps>(({
    mode = "date",
    value,
    onChange,
    placeholder = "Select",
    className,
    showApplyButton = false,
}, ref) => {
    const initialDate = value ? new Date(value) : undefined;
    const {
        selectedDate,
        currentMonth,
        handlePrevMonth,
        handleNextMonth,
        selectDate,
        generateCalendarDays,
    } = useCalendar({ initialDate });

    const [open, setOpen] = useState(false);
    const [localTime, setLocalTime] = useState(
        value ? new Date(value).toTimeString().slice(0, 5) : ""
    );

    const triggerRef = useRef<HTMLDivElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);
    const [modalPos, setModalPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

    // Calculate modal position
    const calculatePositionAndOpen = () => {
        // Use setTimeout to ensure layout is stable
        setTimeout(() => {
            if (triggerRef.current) {
                const rect = triggerRef.current.getBoundingClientRect();

                // Clamp left so modal doesn't overflow viewport
                const modalWidth = 256; // same as class w-64
                const left = Math.min(rect.left + window.scrollX, window.innerWidth - modalWidth - 8);
                const top = rect.bottom + window.scrollY;

                setModalPos({ top, left });
            }
            setOpen(true);
        }, 0);
    };

    // Expose open/close to parent via ref
    useImperativeHandle(ref, () => ({
        open: calculatePositionAndOpen,
        close: () => setOpen(false),
    }));

    // Click outside to close modal
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (!triggerRef.current?.contains(e.target as Node) && !modalRef.current?.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    // Recalculate position if window resizes while open
    useEffect(() => {
        const handleResize = () => {
            if (open && triggerRef.current) {
                const rect = triggerRef.current.getBoundingClientRect();
                const modalWidth = 256;
                const left = Math.min(rect.left + window.scrollX, window.innerWidth - modalWidth - 8);
                const top = rect.bottom + window.scrollY;
                setModalPos({ top, left });
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [open]);

    // Date click
    const handleDateClick = (dayObj: { day: number; currentMonth: boolean }) => {
        const date = selectDate(dayObj.day, dayObj.currentMonth ? 0 : dayObj.day > 15 ? -1 : 1);
        const result = mode === "date" ? date.toISOString().slice(0, 10) : `${date.toISOString().slice(0, 10)}T${localTime}`;
        onChange?.(result);
        if (!showApplyButton) setOpen(false);
    };

    // Time change
    const handleTimeChange = (time: string) => {
        setLocalTime(time);
        if (!showApplyButton) {
            const result = mode === "time" ? time : `${selectedDate?.toISOString().slice(0, 10)}T${time}`;
            onChange?.(result);
            setOpen(false);
        }
    };

    // Apply button
    const handleApply = () => {
        if (!selectedDate) return;
        const result = mode === "date"
            ? selectedDate.toISOString().slice(0, 10)
            : mode === "time"
                ? localTime
                : `${selectedDate.toISOString().slice(0, 10)}T${localTime}`;
        onChange?.(result);
        setOpen(false);
    };

    const IconComponent = mode === "time" ? TimeCalenderIcon : CalenderIcon;
    const formattedValue = selectedDate
        ? new Date(selectedDate).toLocaleString(undefined, {
            dateStyle: mode !== "time" ? "medium" : undefined,
            timeStyle: mode !== "date" ? "short" : undefined,
        })
        : "";

    const calendarDays = generateCalendarDays();

    return (
        <div className="relative w-full">
            {/* Trigger */}
            <div
                ref={triggerRef}
                onClick={calculatePositionAndOpen}
                className={`group flex items-center gap-1 px-2 h-7 rounded-md cursor-pointer transition-all hover:bg-[#2D7186]/30 ${className ?? ""}`}
            >
                <IconComponent className="w-4 h-4 text-[#9DBDC8]" />
                <span className="text-[12px] text-[#FAF9F6] truncate">{formattedValue || placeholder}</span>
            </div>

            {/* Modal */}
            {open && createPortal(
                <div
                    ref={modalRef}
                    style={{ top: modalPos.top, left: modalPos.left }}
                    className="absolute z-[9999] p-3 w-64 rounded-xl bg-[#0B1F26] border border-[#2D7186]/40 shadow-xl"
                >
                    {mode !== "time" && (
                        <>
                            {/* Month header */}
                            <div className="flex justify-between items-center mb-2">
                                <button onClick={handlePrevMonth} className="p-1 rounded hover:bg-[#3189A3]/30 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#66B4CC]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <span className="text-[12px] text-[#FAF9F6] font-medium">
                                    {currentMonth.toLocaleString("default", { month: "long", year: "numeric" })}
                                </span>
                                <button onClick={handleNextMonth} className="p-1 rounded hover:bg-[#3189A3]/30 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#66B4CC]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>

                            {/* Days header */}
                            <div className="grid grid-cols-7 gap-1 mb-1">
                                {DAYS.map(d => <div key={d} className="text-[10px] text-[#9DBDC8] flex justify-center">{d}</div>)}
                            </div>

                            {/* Days grid */}
                            <div className="grid grid-cols-7 gap-1">
                                {calendarDays.map((d, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => handleDateClick(d)}
                                        className={`text-[12px] flex items-center justify-center cursor-pointer rounded-full transition-colors ${d.currentMonth
                                            ? selectedDate?.getDate() === d.day && selectedDate.getMonth() === currentMonth.getMonth()
                                                ? "bg-[#2D7186] text-[#FAF9F6]"
                                                : "text-[#CECECE] hover:bg-[#3189A3]/30"
                                            : "text-[#555] opacity-40 cursor-default"
                                            }`}
                                    >
                                        {d.day}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {mode !== "date" && (
                        <div className="mt-3">
                            <label className="text-[11px] text-[#9DBDC8]">Time</label>
                            <input
                                type="time"
                                value={localTime}
                                onChange={(e) => handleTimeChange(e.target.value)}
                                className="mt-1 w-full h-8 px-2 rounded-md bg-[#081A20] border border-[#2D7186]/40 text-[#FAF9F6] text-[12px] focus:outline-none focus:border-[#66B4CC]"
                            />
                        </div>
                    )}

                    {showApplyButton && (
                        <button
                            onClick={handleApply}
                            className="w-full h-8 rounded-md bg-[#2D7186] hover:bg-[#3189A3] text-[12px] font-medium text-[#FAF9F6] mt-3 transition-colors"
                        >
                            Apply
                        </button>
                    )}
                </div>,
                document.body
            )}
        </div>
    );
});

export default DateTimePicker;
