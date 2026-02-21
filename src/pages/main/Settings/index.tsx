import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import Loader from "../../../components/Loader";
import SettingsPage from "../../../components/Pages/Settings";

const Settings = () => {
    const isLoading = useSelector((state: RootState) => state.app.isLoading);

    return (
        <div className="h-full relative ">
            {isLoading ? <Loader onlySection /> : <SettingsPage />}
        </div>
    );
};

export default Settings;
