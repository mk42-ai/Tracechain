import { lazy } from "react";
import { Outlet } from "react-router-dom";
import Loadable from "../components/Loadable";
import PageLayout from "../layout/PageLayout";
import GuestGuard from "../utils/route-guard/GuestGuard";
import ErrorBoundary from "../components/ErrorBoundary";

const Login = Loadable(lazy(() => import("../pages/auth/Login")));
const SignUp = Loadable(lazy(() => import("../pages/auth/SignUp")));

const AuthRoutes = {
    path: "/auth",
    element: (
        <GuestGuard>
            <PageLayout />
        </GuestGuard>
    ),
    children: [
        {
            element: (
                <ErrorBoundary fallback={<div>Authentication page failed to load.</div>}>
                    <Outlet />
                </ErrorBoundary>
            ),
            children: [
                { path: "login", element: <Login /> },
                { path: "signup", element: <SignUp /> },
            ],
        },
    ],
};

export default AuthRoutes;
