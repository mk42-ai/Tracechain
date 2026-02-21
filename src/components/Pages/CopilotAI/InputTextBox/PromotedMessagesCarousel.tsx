import React, { useRef } from "react";
import { PromotedMessagesCarouselProps } from "../types";

const PromotedMessagesCarousel: React.FC<PromotedMessagesCarouselProps> = ({
    messages,
    onSelect,
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    /** Begin dragging */
    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        isDragging.current = true;
        startX.current = e.pageX - (containerRef.current?.offsetLeft || 0);
        scrollLeft.current = containerRef.current?.scrollLeft || 0;
        containerRef.current?.classList.add("cursor-grabbing");
    };

    /** End dragging */
    const stopDragging = () => {
        isDragging.current = false;
        containerRef.current?.classList.remove("cursor-grabbing");
    };

    const handleMouseLeave = () => stopDragging();
    const handleMouseUp = () => stopDragging();

    /** Handle dragging motion */
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDragging.current) return;
        e.preventDefault();
        const x = e.pageX - (containerRef.current?.offsetLeft || 0);
        const walk = (x - startX.current) * 2; // drag scroll speed
        if (containerRef.current) containerRef.current.scrollLeft = scrollLeft.current - walk;
    };

    /** Convert vertical wheel to horizontal scroll */
    const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
        if (containerRef.current) {
            containerRef.current.scrollLeft += e.deltaY;
        }
    };

    return (
        <div
            ref={containerRef}
            className="flex gap-2 overflow-x-auto py-2 cursor-grab transition-all duration-200"
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            onWheel={handleWheel}
            style={{
                scrollbarWidth: "none", // Firefox
                scrollBehavior: "smooth", // smooth scroll
            }}
        >
            {messages.map((msg, idx) => (
                <button
                    key={idx}
                    onClick={() => onSelect(msg)}
                    className="shrink-0 px-3 py-1 bg-[#1f3c44]/40 text-white rounded-lg border border-[#2d7186] hover:bg-[#2d7186]/60 transition-colors duration-200 cursor-pointer select-none"
                >
                    {msg}
                </button>
            ))}
        </div>
    );
};

export default PromotedMessagesCarousel;
