import React, { useRef } from "react";
import { createPortal } from "react-dom";
import { ModalProps } from "./type";
import { ModalCrossIcon } from "../Icons";
import { useBouncingMotion } from "../../hooks/useBouncingMotion";

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    // Refs MUST exist regardless of isOpen
    const overlayRef = useRef<HTMLDivElement>(null);
    const ballRef = useRef<HTMLDivElement>(null);

    // Hook MUST be called unconditionally
    useBouncingMotion(ballRef, overlayRef, {
        startX: 1,
        startY: 1,
        velocityX: 2.0,
        velocityY: 2.5,
    });

    if (!isOpen) return null;

    const modalContent = (
        <div
            ref={overlayRef}
            onClick={onClose}
            className="
        fixed inset-0 z-999
        flex items-center justify-center
        bg-[#0606068d]
        backdrop-blur-[10.3px]
      "
        >
            {/* Animated element */}
            <div
                ref={ballRef}
                className="floating-ball pointer-events-none absolute top-0 left-0 z-10"
            />

            {/* Modal */}
            <div
                onClick={(e) => e.stopPropagation()}
                className="
          relative z-20
          bg-glass
          w-[90%] max-w-4xl
          h-[85vh]
          rounded-lg shadow-2xl
          flex flex-col
          overflow-hidden
        "
            >
                {/* Header */}
                {title && (
                    <div className="bg-gradient-linear h-9 flex items-center justify-between px-3 shrink-0">
                        <h2 className="text-[12px] font-sohne font-medium text-[#66B4CC]">
                            {title}
                        </h2>
                        <button
                            onClick={onClose}
                            className="w-5 h-5 flex items-center justify-center rounded hover:bg-[#66B4CC33] cursor-pointer"
                        >
                            <ModalCrossIcon className="text-[#C6C6C6]" />
                        </button>
                    </div>
                )}

                {/* Body (no scroll here) */}
                <div className="flex-1 overflow-hidden p-3">
                    {children}
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default Modal;
