import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../../store";
import { setSearch } from "../../../../../store/slices/batchSlice";
import { useNavigate } from "react-router-dom";
import { DashboardIcon, SearchIcon } from "../../../../Icons";

const DashboardHeader = () => {
    const search = useSelector((state: RootState) => state.batch.search);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const prevSearchRef = useRef("");

    useEffect(() => {
        const trimmed = search.trim();
        if (trimmed === prevSearchRef.current) return;

        const handler = setTimeout(() => {
            prevSearchRef.current = trimmed;

            if (trimmed.length > 0) {
                navigate("/batches"); // redirect to Batches page
            }
        }, 300);

        return () => clearTimeout(handler);
    }, [search, navigate]);

    return (
        <header className="bg-glass bg-gradient-linear-reverse flex items-center justify-between h-11 mr-5 px-3 rounded-lg w-full border border-[#1f3c447f] shadow-lg">
            <div className="flex items-center">
                <DashboardIcon />
                <h1 className="ml-4 text-[20px] font-sohne font-normal leading-7 text-[#CECECE] dark:text-[#CECECE]">
                    Dashboard
                </h1>
            </div>
            <div className="relative py-2 w-70 group">
                <input
                    value={search}
                    onChange={(e) => dispatch(setSearch(e.target.value))}
                    placeholder="Search Batch ID, Hash, or Event..."
                    className="bg-glass px-2 pr-8 h-7 w-full rounded-sm text-[12px] font-sohne font-normal leading-6 text-[#66B4CC] placeholder:text-[#66B4CC]/50 outline-none border border-transparent transition-all duration-200 ease-out
                     hover:border-[#66B4CC]/40 focus:border-[#66B4CC] focus:ring-1 focus:ring-[#66B4CC]/35 focus:placeholder:text-[#66B4CC]"/>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[#66B4CC]/70 cursor-pointer transition-colors duration-200 ease-out
                group-hover:text-[#66B4CC] group-focus-within:text-[#66B4CC]">
                    <SearchIcon />
                </div>
            </div>
            {/* <div className="relative py-2 w-70">
                <input
                    value={search}
                    onChange={(e) => dispatch(setSearch(e.target.value))}
                    placeholder="Search Batch ID, Hash, or Event..."
                    className="bg-glass px-2 pr-8 h-7 w-full rounded-sm placeholder-[#66B4CC] text-[#66B4CC] text-[14px] font-sohne font-normal leading-7 outline-none"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[#66B4CC]">
                    <SearchIcon />
                </div>
            </div> */}
        </header>
    );
};

export default DashboardHeader;
