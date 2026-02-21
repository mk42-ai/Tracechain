import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import Loader from "../../../components/Loader";
import DashboardPage from "../../../components/Pages/Dashboard";

const Dashboard = () => {
    const isLoading = useSelector((state: RootState) => state.app.isLoading);

    return (
        <div className="h-full relative">
            {isLoading ? <Loader onlySection /> : <DashboardPage />}
        </div>
    );
};

export default Dashboard;
