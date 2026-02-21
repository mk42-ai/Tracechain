import { useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

const ThemeInitializer = ({ children }: { children: React.ReactNode }) => {
    const theme = useSelector((state: RootState) => state.app.theme);

    useEffect(() => {
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [theme]);

    return <>{children}</>;
};

export default ThemeInitializer;
