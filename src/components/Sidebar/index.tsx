import { useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { SidebarLogoIcon } from "../Icons";
import { setActiveSidebarItem } from "../../store/slices/appSlice";
import { SIDEBAR_ITEMS } from "../../constants/sidebarItems";

const activeStyle = {
  background:
    "linear-gradient(90deg, rgba(5, 81, 119, 0.65) -42.4%, rgba(9, 150, 221, 0.05) 67.4%)",
};

const Sidebar = () => {
  const dispatch = useDispatch();

  const handleClick = (key: string, route: string) => {
    dispatch(setActiveSidebarItem({ key, route }));
  };

  return (
    <aside className="bg-glass w-62.5 h-full rounded-lg text-white flex flex-col border border-[#1f3c447f] shadow-lg">
      <div className="flex mx-4 mt-4 h-11 shrink-0">
        <NavLink
          to="/"
          onClick={() => handleClick("dashboard", "/")}
          className="w-36.25 h-6 focus:outline-none focus:ring-0"
        >
          <SidebarLogoIcon />
        </NavLink>
      </div>

      <div className="flex-1 yScrollbar mb-2">
        <nav className="flex flex-col px-0">
          {/* Platform */}
          <div className="mx-2 h-6">
            <span className="text-black dark:text-[#C6C6C6] text-[12px]">
              Platform
            </span>
          </div>

          {SIDEBAR_ITEMS.filter(i => i.section === "platform").map(
            ({ key, label, route, icon: Icon }) => (
              <div key={key} className="flex h-9 hover:bg-[#0996dd17]">
                <NavLink
                  to={route}
                  onClick={() => handleClick(key, route)}
                  className="flex items-center px-3 w-full"
                  style={({ isActive }) =>
                    isActive ? activeStyle : undefined
                  }
                >
                  <div className="mr-2">
                    <Icon className="stroke-current text-[#C6C6C6]" />
                  </div>
                  <span className="text-black dark:text-[#C6C6C6] text-[12px]">
                    {label}
                  </span>
                </NavLink>
              </div>
            )
          )}

          {/* Settings */}
          <div className="mx-2 mt-4 h-6">
            <span className="text-black dark:text-[#C6C6C6] text-[12px]">
              Settings
            </span>
          </div>

          {SIDEBAR_ITEMS.filter(i => i.section === "settings").map(
            ({ key, label, route, icon: Icon }) => (
              <div key={key} className="flex h-9 hover:bg-[#0996dd17]">
                <NavLink
                  to={route}
                  onClick={() => handleClick(key, route)}
                  className="flex items-center px-3 w-full"
                  style={({ isActive }) =>
                    isActive ? activeStyle : undefined
                  }
                >
                  <div className="mr-2">
                    <Icon className="stroke-current text-[#C6C6C6]" />
                  </div>
                  <span className="text-black dark:text-[#C6C6C6] text-[12px]">
                    {label}
                  </span>
                </NavLink>
              </div>
            )
          )}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
