import { useRef } from "react";
import { Outlet } from "react-router-dom";
import ErrorBoundary from "../../components/ErrorBoundary";
import { useBouncingMotion } from "../../hooks/useBouncingMotion";

const PageLayout = () => {
    const mainRef = useRef<HTMLDivElement>(null);
    const mainBallRef = useRef<HTMLDivElement>(null);

    useBouncingMotion(mainBallRef, mainRef, {
        startX: 1,
        startY: 1,
        velocityX: 2.0,
        velocityY: 2.5,
    });

    return (
        <div className="flex h-screen w-screen flex-col overflow-hidden">
            <main ref={mainRef} className="flex flex-1 h-full relative overflow-y-auto">
                <div ref={mainBallRef} className="floating-ball pointer-events-none" />
                <ErrorBoundary fallback={<div>Page failed to load</div>}>
                    <Outlet />
                </ErrorBoundary>
            </main>
        </div>
    );
};

export default PageLayout;
