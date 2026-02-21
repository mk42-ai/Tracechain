import { useRef } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import ErrorBoundary from "../../components/ErrorBoundary";
import { useBouncingMotion } from "../../hooks/useBouncingMotion";
import { SidebarRouteSync } from "../../components/Sidebar/SidebarRouteSync";

const MainLayout = () => {
  const mainRef = useRef<HTMLDivElement>(null);
  const mainBallRef = useRef<HTMLDivElement>(null);
  const sideBarRef = useRef<HTMLDivElement>(null);
  const sideBarBallRef = useRef<HTMLDivElement>(null);

  useBouncingMotion(mainBallRef, mainRef, {
    startX: 1,
    startY: 1,
    velocityX: 2.0,
    velocityY: 2.5,
  });

  useBouncingMotion(sideBarBallRef, sideBarRef, {
    startX: -300,
    startY: 1,
    velocityY: 1.5,
    onlyVertical: true,
  });

  return (
    <div className="flex h-screen w-screen overflow-hidden relative">
      <SidebarRouteSync />
      <div className="m-5 z-20">
        <div ref={sideBarRef} className="flex-1 h-full relative overflow-hidden">
          <div ref={sideBarBallRef} className="floating-ball pointer-events-none" />
          <Sidebar />
        </div>
      </div>
      <div className="flex flex-col flex-1 overflow-hidden z-10">
        <main ref={mainRef} className="flex-1 h-full relative overflow-hidden">
          <div ref={mainBallRef} className="floating-ball pointer-events-none" />
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
