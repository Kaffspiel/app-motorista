import { createBrowserRouter } from "react-router";
import Root from "./pages/Root";
import MainRoute from "./pages/MainRoute";
import DriverRouteView from "./pages/DriverRouteView";
import RouteRegistry from "./pages/RouteRegistry";
import VehicleInfo from "./pages/VehicleInfo";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: MainRoute },
      { path: "route/:routeId", Component: DriverRouteView },
      { path: "registro", Component: RouteRegistry },
      { path: "veiculo", Component: VehicleInfo },
      { path: "*", Component: NotFound },
    ],
  },
]);