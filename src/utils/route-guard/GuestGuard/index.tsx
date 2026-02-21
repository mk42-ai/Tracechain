import { useEffect } from "react";
import type { GuestGuardProps } from "./types.ts";
import Loader from "../../../components/Loader";
import { APP_DEFAULT_PATH } from "../../../constants";
import { useAppSelector } from "../../../hooks/redux-hooks";
import { useLocation, useNavigate } from "react-router-dom";

const GuestGuard = ({ children }: GuestGuardProps) => {
    const navigate = useNavigate();
    const location = useLocation();

    const isLoggedIn = useAppSelector((state) => state.app.isLoggedIn);
    const isLoading = useAppSelector((state) => state.app.isLoading);

    useEffect(() => {
        if (isLoading) return;

        if (isLoggedIn) {
            navigate(location.state?.from ?? APP_DEFAULT_PATH, {
                replace: true,
            });
        }
    }, [isLoggedIn, isLoading, navigate, location]);

    if (isLoading) return <Loader className="h-screen items-center justify-center" />;

    return <>{children}</>;
};

export default GuestGuard;
