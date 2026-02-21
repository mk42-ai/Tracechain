import { useRef } from "react";
import { DateRangeFilterProps } from "../../types";
import DateTimePicker from "../../../../DateTimePicker";
import { DateTimePickerHandle } from "../../../../DateTimePicker/types";

const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
    from, to, setFrom, setTo, onApply
}) => {
    const fromRef = useRef<DateTimePickerHandle>(null);
    const toRef = useRef<DateTimePickerHandle>(null);
    const lastAppliedRef = useRef<{ from: string; to: string } | null>(null);

    const handleFromChange = (value: string) => {
        setFrom?.(value);

        // Auto open TO picker
        requestAnimationFrame(() => {
            toRef.current?.open();
        });
    };

    const handleToChange = (value: string) => {
        setTo?.(value);
        if (!from) return;

        const last = lastAppliedRef.current;
        if (last?.from === from && last?.to === value) return;

        lastAppliedRef.current = { from, to: value };
        onApply(from, value);

        requestAnimationFrame(() => {
            toRef.current?.close();
        });
    };

    const handleManualApply = () => {
        if (!from || !to) return;
        lastAppliedRef.current = { from, to };
        onApply(from, to);
    };

    return (
        <div className="flex items-center mr-2">
            <div className="flex items-center rounded-l-full bg-glass border border-[#2D7186]/40 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] focus-within:border-[#66B4CC] focus-within:shadow-[0_0_0_1px_rgba(102,180,204,0.35)] transition-all duration-200">
                {/* FROM */}
                <div className="flex items-center px-3 h-8">
                    <DateTimePicker
                        mode="date"
                        placeholder="From"
                        value={from}
                        onChange={handleFromChange}
                        showApplyButton={false}
                        ref={fromRef}
                        className="h-7"
                    />
                </div>

                <div className="w-px h-6 bg-[#2D7186]/40" />

                {/* TO */}
                <div className="flex items-center px-3 h-8">
                    <DateTimePicker
                        mode="date"
                        placeholder="To"
                        value={to}
                        onChange={handleToChange}
                        showApplyButton={false}
                        ref={toRef}
                        className="h-7"
                    />
                </div>
            </div>

            {/* Apply */}
            <button
                onClick={handleManualApply}
                disabled={!from || !to}
                className="px-5 h-8 rounded-r-full bg-[#2D7186] hover:bg-[#3189A3] disabled:opacity-50 text-[12px] font-sohne font-medium text-[#FAF9F6] transition-colors"
            >
                Filter
            </button>
        </div>
    );
};

export default DateRangeFilter;
