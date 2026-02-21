import ApiTable from "../Table";
import QuickCreateKey from "../QuickCreateKey";
import KeyDetails from "../KeyDetails";
import { api, headers, keyDetails } from "../../constants";
import { PlusIcon } from "../../../../Icons";

const ApiBody = () => {
    const showDetails = Boolean(keyDetails);

    return (
        <div className="mt-3 space-y-3">
            <div className="flex items-center justify-between">
                <p className="text-[14px] font-sohne font-normal leading-5 text-[#999] italic">
                    Manage programmatic access to TraceChain. Rotate keys regularly and scope permissions tightly.
                </p>
                <button className="bg-[#2D7186] hover:bg-[#3690ad] transition-colors text-[#FAF9F6] text-xl leading-none w-10 h-10 rounded-md flex items-center justify-center">
                    <PlusIcon className="" />
                </button>
            </div>

            <div className="yScrollbar h-[calc(100vh-150px)] pr-2">
                <QuickCreateKey />

                <div className={`grid grid-cols-1 ${showDetails ? "xl:grid-cols-2" : ""} gap-3 w-full items-start mt-4`}>
                    <ApiTable title="Existing Keys" data={api} headers={headers} />
                    {showDetails && <KeyDetails data={keyDetails} />}
                </div>
            </div>
        </div>
    );
};

export default ApiBody;
