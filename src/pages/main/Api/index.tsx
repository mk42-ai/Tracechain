import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import Loader from "../../../components/Loader";
import ApiPage from "../../../components/Pages/Api";

const Api = () => {
    const isLoading = useSelector((state: RootState) => state.app.isLoading);

    return (
        <div className="h-full relative">
            {isLoading ? <Loader onlySection /> : <ApiPage />}
        </div>
    );
};

export default Api;
