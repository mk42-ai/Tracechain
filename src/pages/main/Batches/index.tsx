import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import Loader from "../../../components/Loader";
import BatchesPage from "../../../components/Pages/Batches";

const Batches = () => {
    const isLoading = useSelector((state: RootState) => state.app.isLoading);

    return (
        <div className="h-full relative ">
            {isLoading ? <Loader onlySection /> : <BatchesPage />}
        </div>
    );
};

export default Batches;
