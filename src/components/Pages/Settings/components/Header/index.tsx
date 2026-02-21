import { SearchIcon, SettingsIcon } from "../../../../Icons";

const SettingsHeader = () => {
    return (
        <header className="bg-glass bg-gradient-linear-reverse flex items-center justify-between h-11 mr-5 px-3 rounded-lg w-full">
            <div className="flex items-center">
                <SettingsIcon />
                <h1 className="ml-4 text-[20px] font-sohne font-normal leading-7 text-[#CECECE]">
                    Settings
                </h1>
            </div>
            <div className="relative py-2">
                <input
                    placeholder="Filter by key, scope, or status..."
                    className="bg-glass px-2 h-7 w-[292px] rounded-sm 
                                placeholder-[#66B4CC] text-[#66B4CC] 
                            text-[14px] font-sohne font-normal leading-7 
                            outline-none"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[#66B4CC]">
                    <SearchIcon className="text-white" />
                </div>
            </div>
        </header>
    );
};

export default SettingsHeader;
