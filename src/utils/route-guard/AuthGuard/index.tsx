import { useSelector } from "react-redux";
import type { PropsWithChildren } from "react";
import type { RootState } from "../../../store";
import { Navigate, useLocation } from "react-router-dom";

const AuthGuard = ({ children }: PropsWithChildren) => {
    const isLoggedIn = useSelector((state: RootState) => state.app.isLoggedIn);
    const location = useLocation();

    if (!isLoggedIn) {
        return (
            <Navigate
                to="/auth/login"
                replace
                state={{ from: location.pathname }}
            />
        );
    }
    if (!isLoggedIn) return null;
    
    return <>{children}</>;
};

export default AuthGuard;
