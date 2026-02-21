import { ActionCardProps } from "../types";

const ActionCard = ({ Icon, title, description }: ActionCardProps) => (
    <div className="bg-glass hover-white-effect p-5 rounded-xl flex-1 flex flex-col justify-between cursor-pointer border border-[#1f3c447f] shadow-lg">
        <div className="flex items-center mb-2">
            <div className="mr-1">
                <Icon className="text-[#24B5FC]" />
            </div>
            <div>
                <span className="text-[16px] font-sohne font-medium leading-4 bg-linear-to-r from-[#00A8FB] to-[#C3F1FF] bg-clip-text text-transparent">
                    {title}
                </span>
            </div>
        </div>
        <div className="flex mt-auto">
            <span className="text-[12px] font-sohne font-light leading-4 text-[#FAF9F6]">
                {description}
            </span>
        </div>
    </div>
);

export default ActionCard;