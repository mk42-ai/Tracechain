import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSearch } from "../../store/slices/batchSlice";
import { SIDEBAR_ITEMS } from "../../constants/sidebarItems";
import { setActiveSidebarItem } from "../../store/slices/appSlice";

export const SidebarRouteSync = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    const match = SIDEBAR_ITEMS.find(
      (item) => item.route === location.pathname
    );

    if (match) {
      dispatch(
        setActiveSidebarItem({
          key: match.key,
          route: match.route,
        })
      );
    }
    
    if (location.pathname !== "/batches") {
      dispatch(setSearch(""));
    }
  }, [location.pathname, dispatch]);

  return null;
};
