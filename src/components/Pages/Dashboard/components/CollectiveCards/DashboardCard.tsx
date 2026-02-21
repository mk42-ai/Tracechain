import { FC } from "react";
import { DashboardCardProps } from "../../types";

const DashboardCard: FC<DashboardCardProps> = ({ title, value, extraText, icon, iconColor, suffix }) => (
    <div className="bg-glass w-full rounded-lg h-25 border border-[#1f3c447f] shadow-lg border hover:border-[#3fd0dd] transition-colors duration-150 ">
        <div className="flex flex-col py-3">
            <span className="mb-2 text-[14px] font-sohne font-normal leading-4 text-[#66B4CC]">{title}</span>
            <div className="mb-2 text-[24px] font-sohne font-bold leading-7 text-[#FDFDFD]">
                {value}{suffix && typeof value === "number" && !isNaN(value) ? suffix : ""}
            </div>
            {extraText && (
                <div className="flex items-center justify-center text-center">
                    {icon && <div className="mr-2" style={{ color: iconColor }}>{icon}</div>}
                    <span className="text-[14px] font-sohne font-normal leading-4 text-[#66B4CC]">{extraText}</span>
                </div>
            )}
        </div>
    </div>
);

export default DashboardCard;
