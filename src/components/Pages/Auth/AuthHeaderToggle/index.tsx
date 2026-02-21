
import { Link, useLocation } from "react-router-dom";

const AuthHeaderToggle = () => {
    const location = useLocation();
    const isLogin = location.pathname.includes("/login");
    const isSignUp = location.pathname.includes("/signup");

    return (
        <div className="h-[42px] border border-[#282828] rounded-md p-2 flex items-center">
            <Link to="/auth/login"
                className={`mr-3 w-[52px] h-[26px] rounded-sm text-[14px] font-sohne font-normal leading-6 text-[#FDFDFD] flex items-center justify-center truncate
                    ${isLogin ? "bg-[#21A6CF]" : "bg-transparent text-[#999999]"}`}
            >
                Login
            </Link>
            <Link to="/auth/signup"
                className={`w-[63px] h-[26px] rounded-sm text-[14px] font-sohne font-normal leading-6 text-[#FDFDFD] flex items-center justify-center truncate
                    ${isSignUp ? "bg-[#21A6CF]" : "bg-transparent text-[#999999]"}`}
            >
                Sign up
            </Link>
        </div>
    );
};

export default AuthHeaderToggle;