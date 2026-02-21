import { lazy } from "react";
import { Outlet } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Loadable from "../components/Loadable";
import AuthGuard from "../utils/route-guard/AuthGuard";
import ErrorBoundary from "../components/ErrorBoundary";

const Dashboard = Loadable(lazy(() => import("../pages/main/Dashboard")));
const CopilotAI = Loadable(lazy(() => import("../pages/main/CopilotAI")));
const Batches = Loadable(lazy(() => import("../pages/main/Batches")));
const Api = Loadable(lazy(() => import("../pages/main/Api")));
const AccessLogs = Loadable(lazy(() => import("../pages/main/AccessLogs")));
const Explorer = Loadable(lazy(() => import("../pages/main/Explorer")));
const Settings = Loadable(lazy(() => import("../pages/main/Settings")));

const MainRoutes = {
  path: "/",
  element: (
    <AuthGuard>
      <MainLayout />
    </AuthGuard>
  ),
  children: [
    {
      element: (
        <ErrorBoundary fallback={<div>Something went wrong on this page.</div>}>
          <Outlet />
        </ErrorBoundary>
      ),
      children: [
        { index: true, element: <Dashboard /> },
        { path: "copilot", element: <CopilotAI /> },
        { path: "api", element: <Api /> },
        { path: "access-logs", element: <AccessLogs /> },
        { path: "batches", element: <Batches /> },
        { path: "explorer", element: <Explorer /> },
        { path: "settings", element: <Settings /> },
      ],
    },
  ],
};

export default MainRoutes;
