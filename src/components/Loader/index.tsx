import { createPortal } from "react-dom";
import { LoadingSpinnerIcon } from "../Icons";
import type { LoaderProps } from "./type";
import { useBouncingMotion } from "../../hooks/useBouncingMotion";
import { useRef } from "react";

const Loader = ({ className = "", fullScreen = false, onlySection = false }: LoaderProps) => {
    const mainRef = useRef<HTMLDivElement>(null);
    const mainBallRef = useRef<HTMLDivElement>(null);

    useBouncingMotion(mainBallRef, mainRef, {
        startX: 1,
        startY: 1,
        velocityX: 2.0,
        velocityY: 2.5,
    });

    if (fullScreen) {
        return createPortal(
            <div className="flex flex-col flex-1 overflow-hidden z-10">
                <main ref={mainRef} className="flex-1 h-full relative overflow-hidden">
                    <div ref={mainBallRef} className="floating-ball pointer-events-none" />
                    <div className={`fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center z-9999 ${className}`}>
                        <LoadingSpinnerIcon className="animate-spin h-8 w-8" />
                    </div>
                </main>
            </div>
            ,
            document.body
        );
    }
    if (onlySection) {
        return createPortal(
            <div
                className={`${className}`}
                style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 9999
                }}
            >
                <LoadingSpinnerIcon className="animate-spin h-8 w-8" />
            </div>,
            document.body
        );
    }

    return (
        <div className={`flex-1 h-full`}>
            <div className={`flex h-full w-full ${className}`}>
                <LoadingSpinnerIcon className="animate-spin h-8 w-8" />
            </div>
        </div>
    );
};

export default Loader;