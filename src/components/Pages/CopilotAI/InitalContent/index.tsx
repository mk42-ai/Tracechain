import ActionCard from "../ActionCard";
import { VerifyBatchIntegrityIcon, SearchAgentEventsIcon, LogoIcon, GenerateReportIcon, CopilotDocumentationIcon } from "../../../Icons";

const InitalContent = () => {
    return (
        <div className="flex flex-col items-center justify-center mt-50 mb-8">
            <div className="flex flex-col items-center mb-5">
                <LogoIcon />
                <p className="mt-2 text-center max-w-xl text-[20px] font-sohne font-light leading-7 text-[#CECECE]">
                    I can help you audit batches, verify specific event hashes, or explain
                    compliance violations on the Inveniem L2 Chain.
                </p>
            </div>
            <div className="flex flex-col space-y-4 w-full max-w-2xl">
                <div className="flex space-x-4 items-stretch">
                    <ActionCard
                        Icon={VerifyBatchIntegrityIcon}
                        title="Verify Batch Integrity"
                        description="Run a cryptographic check on the latest anchor."
                    />
                    <ActionCard
                        Icon={SearchAgentEventsIcon}
                        title="Search Agent Events"
                        description="Find all compliance logs for a specific agent ID."
                    />
                </div>
                <div className="flex space-x-4 items-stretch">
                    <ActionCard
                        Icon={CopilotDocumentationIcon}
                        title="Documentation"
                        description="How does TraceChain anchor data to MANTRA L2?"
                    />
                    <ActionCard
                        Icon={GenerateReportIcon}
                        title="Generate Report"
                        description="Create a PDF summary of today's anchors."
                    />
                </div>
            </div>
        </div>
    );
};

export default InitalContent;
