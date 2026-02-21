import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import Loader from "../../../components/Loader";
import AccessLogPage from "../../../components/Pages/AccessLogs";

const AccessLogs = () => {
    const isLoading = useSelector((state: RootState) => state.app.isLoading);

    return (
        <div className="h-full relative">
            {isLoading ? <Loader onlySection /> : <AccessLogPage />}
        </div>
    );
};

export default AccessLogs;