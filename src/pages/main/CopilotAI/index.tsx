import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import Loader from "../../../components/Loader";
import { LogoWaterMarkIcon } from "../../../components/Icons";
import CopilotAIComponent from "../../../components/Pages/CopilotAI";

const CopilotAI = () => {
  const isLoading = useSelector((state: RootState) => state.app.isLoading);
  return (
    <div className="h-full relative ">
      {isLoading ? (
        <Loader onlySection />
      ) : (
        <div className="relative flex flex-col items-center justify-center h-full">
          <LogoWaterMarkIcon className="absolute inset-0 m-auto w-120 opacity-10 pointer-events-none select-none" />
          <div className="relative z-10 w-full h-full flex flex-col">
            <CopilotAIComponent />
          </div>
        </div>
      )}
    </div>
  );
};

export default CopilotAI;
