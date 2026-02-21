import { useRoutes, Navigate } from "react-router-dom";
import AuthRoutes from "./AuthRoutes";
import MainRoutes from "./MainRoutes";

const Routes = () => {
  return useRoutes([
    AuthRoutes,
    MainRoutes,
    { path: "*", element: <Navigate to="/" /> },
  ]);
};

export default Routes;
