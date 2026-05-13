/* eslint-disable react-refresh/only-export-components */
import React from "react";
import { Navigate, Route } from "react-router-dom";

// components
import PrivateRoute from "./PrivateRoute";
import TicketsApp from "../pages/apps/Tickets";

// lazy load all the views

// auth
const Login = React.lazy(() => import("../pages/auth/Login"));
const Register = React.lazy(() => import("../pages/auth/Register"));
const RecoverPassword = React.lazy(
  () => import("../pages/auth/RecoverPassword"),
);
const LockScreen = React.lazy(() => import("../pages/auth/LockScreen"));

// dashboard
const Dashboard = React.lazy(() => import("../pages/dashboard/"));

// apps
const CalendarApp = React.lazy(() => import("../pages/apps/Calendar"));

const FileManagerApp = React.lazy(() => import("../pages/apps/FileManager"));

const KanbanApp = React.lazy(() => import("../pages/apps/Kanban"));

const BannerDetails = React.lazy(
  () => import("../pages/apps/about/BannerDetails"),
);

const AboutDetails = React.lazy(
  () => import("../pages/apps/about/AboutDetails"),
);

// extra pages
const Starter = React.lazy(() => import("../pages/extra/Starter"));

const Timeline = React.lazy(() => import("../pages/extra/TimeLine"));

const Invoice = React.lazy(() => import("../pages/extra/Invoice"));

const Gallery = React.lazy(() => import("../pages/extra/Gallery"));

const FAQs = React.lazy(() => import("../pages/extra/FAQs"));

const Pricing = React.lazy(() => import("../pages/extra/Pricing"));

// error pages
const Maintenance = React.lazy(() => import("../pages/error/Maintenance"));

const ComingSoon = React.lazy(() => import("../pages/error/ComingSoon"));

const Error404 = React.lazy(() => import("../pages/error/Error404"));

const Error404Alt = React.lazy(() => import("../pages/error/Error404Alt"));

const Error500 = React.lazy(() => import("../pages/error/Error500"));

// base ui
const Accordions = React.lazy(() => import("../pages/ui/Accordions"));

const Alerts = React.lazy(() => import("../pages/ui/Alerts"));

const Avatars = React.lazy(() => import("../pages/ui/Avatars"));

const Buttons = React.lazy(() => import("../pages/ui/Buttons"));

const Badges = React.lazy(() => import("../pages/ui/Badges"));

const Breadcrumb = React.lazy(() => import("../pages/ui/Breadcrumb"));

const Cards = React.lazy(() => import("../pages/ui/Cards"));

const Collapse = React.lazy(() => import("../pages/ui/Collapse"));

const Dismissible = React.lazy(() => import("../pages/ui/Dismissible"));

const Dropdowns = React.lazy(() => import("../pages/ui/Dropdowns"));

const Progress = React.lazy(() => import("../pages/ui/Progress"));

const Skeleton = React.lazy(() => import("../pages/ui/Skeleton"));

const Spinners = React.lazy(() => import("../pages/ui/Spinners"));

const ListGroup = React.lazy(() => import("../pages/ui/ListGroup"));

const Ratio = React.lazy(() => import("../pages/ui/Ratio"));

const Tabs = React.lazy(() => import("../pages/ui/Tabs"));

const Modals = React.lazy(() => import("../pages/ui/Modals"));

const Offcanvas = React.lazy(() => import("../pages/ui/Offcanvas"));

const Popovers = React.lazy(() => import("../pages/ui/Popovers"));

const Tooltips = React.lazy(() => import("../pages/ui/Tooltips"));

const Typography = React.lazy(() => import("../pages/ui/Typography"));

// extended ui
const Swiper = React.lazy(() => import("../pages/extended/Swiper"));

const NestableList = React.lazy(() => import("../pages/extended/NestableList"));

const Ratings = React.lazy(() => import("../pages/extended/Ratings"));

const Animation = React.lazy(() => import("../pages/extended/Animation"));

const Player = React.lazy(() => import("../pages/extended/Player"));

const Scrollbar = React.lazy(() => import("../pages/extended/Scrollbar"));

const SweetAlert = React.lazy(() => import("../pages/extended/SweetAlert"));

const TourPage = React.lazy(() => import("../pages/extended/TourPage"));

const TippyTooltip = React.lazy(() => import("../pages/extended/TippyTooltip"));

const Lightbox = React.lazy(() => import("../pages/extended/Lightbox"));

// forms
const FormElements = React.lazy(() => import("../pages/forms/FormElements"));

const FormSelect = React.lazy(() => import("../pages/forms/Select"));

const Range = React.lazy(() => import("../pages/forms/Range"));

const Pickers = React.lazy(() => import("../pages/forms/Pickers"));

const Masks = React.lazy(() => import("../pages/forms/Masks"));

const Editor = React.lazy(() => import("../pages/forms/Editor"));

const FileUploads = React.lazy(() => import("../pages/forms/FileUploads"));

const Validation = React.lazy(() => import("../pages/forms/Validation"));

const FormLayout = React.lazy(() => import("../pages/forms/FormLayout"));

// tables
const BasicTables = React.lazy(() => import("../pages/tables/BasicTables"));

const DataTables = React.lazy(() => import("../pages/tables/DataTables"));

// icons
const MingCuteIcons = React.lazy(
  () => import("../pages/ui/icons/MingCuteIcons"),
);

const FeatherIcons = React.lazy(() => import("../pages/ui/icons/FeatherIcons"));

const MaterialSymbolIcons = React.lazy(
  () => import("../pages/ui/icons/MaterialSymbolIcons"),
);

// chart
const Chart = React.lazy(() => import("../pages/ui/Chart"));

// maps
const VectorMaps = React.lazy(() => import("../pages/ui/maps/VectorMaps"));

const GoogleMaps = React.lazy(() => import("../pages/ui/maps/GoogleMaps"));

// dashboards
const dashboardRoutes = {
  path: "/home",
  name: "Dashboards",
  icon: "home",
  header: "Navigation",

  children: [
    {
      path: "/",
      name: "Root",
      element: <Navigate to="/dashboard" />,
      route: PrivateRoute,
    },
    {
      path: "/dashboard",
      name: "Dashboard",
      element: <Dashboard />,
      route: PrivateRoute,
    },
  ],
};

// Apps
const calendarAppRoutes = {
  path: "/apps/calendar",
  name: "Calendar",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "calendar",
  element: <CalendarApp />,
  header: "Apps",
};

const ticketsAppRoutes = {
  path: "/apps/tickets",
  name: "Tickets",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "tickets",
  element: <TicketsApp />,
  header: "Apps",
};

const fileAppRoutes = {
  path: "/apps/file-manager",
  name: "File Manager",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "filemanager",
  element: <FileManagerApp />,
  header: "Apps",
};

const kanbanAppRoutes = {
  path: "/apps/kanban",
  name: "Kanban Board",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "kanban",
  element: <KanbanApp />,
  header: "Apps",
};

const projectAppRoutes = {
  path: "about-us",
  name: "About-Us",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "project",

  children: [
    {
      path: "banner-details",
      name: "banner-details",
      element: <BannerDetails />,
      route: PrivateRoute,
    },
    {
      path: "details",
      name: "details",
      element: <AboutDetails />,
      route: PrivateRoute,
    },
  ],
};

const appRoutes = [
  calendarAppRoutes,
  ticketsAppRoutes,
  projectAppRoutes,
  kanbanAppRoutes,
  fileAppRoutes,
];

// pages
const customPagesRoutes = {
  path: "/pages",
  name: "Pages",
  icon: "pages",
  header: "Custom",

  children: [
    {
      path: "/pages/starter",
      name: "Starter",
      element: <Starter />,
      route: PrivateRoute,
    },
    {
      path: "/pages/timeline",
      name: "Timeline",
      element: <Timeline />,
      route: PrivateRoute,
    },
    {
      path: "/pages/invoice",
      name: "Invoice",
      element: <Invoice />,
      route: PrivateRoute,
    },
    {
      path: "/pages/gallery",
      name: "Gallery",
      element: <Gallery />,
      route: PrivateRoute,
    },
    {
      path: "/pages/faqs",
      name: "FAQs",
      element: <FAQs />,
      route: PrivateRoute,
    },
    {
      path: "/pages/pricing",
      name: "Pricing",
      element: <Pricing />,
      route: PrivateRoute,
    },
    {
      path: "/error-404-alt",
      name: "Error - 404-alt",
      element: <Error404Alt />,
      route: PrivateRoute,
    },
  ],
};

// tables
const tableRoutes = {
  path: "/tables",
  name: "Tables",
  icon: "table",
  header: "Elements",

  children: [
    {
      path: "/ui/tables/basic-tables",
      name: "Basic Tables",
      element: <BasicTables />,
      route: PrivateRoute,
    },
    {
      path: "/ui/tables/data-tables",
      name: "Data Tables",
      element: <DataTables />,
      route: PrivateRoute,
    },
  ],
};

// ui
const uiRoutes = {
  path: "/ui",
  name: "Components",
  icon: "pocket",
  header: "Elements",

  children: [
    {
      path: "/ui/components",
      name: "Components",

      children: [
        {
          path: "/ui/accordions",
          name: "Accordions",
          element: <Accordions />,
          route: PrivateRoute,
        },
      ],
    },
  ],
};

const chartRoutes = {
  path: "/ui/chart",
  name: "Chart",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "Chart",
  element: <Chart />,
  header: "Elements",
};

// auth
const authRoutes = [
  {
    path: "/auth/login",
    name: "Login",
    element: <Login />,
    route: Route,
  },
  {
    path: "/auth/register",
    name: "Register",
    element: <Register />,
    route: Route,
  },
  {
    path: "/auth/recover-password",
    name: "Recover Password",
    element: <RecoverPassword />,
    route: Route,
  },
  {
    path: "/auth/lock-screen",
    name: "Lock Screen",
    element: <LockScreen />,
    route: Route,
  },
];

// public routes
const otherPublicRoutes = [
  {
    path: "*",
    name: "Error - 404",
    element: <Error404 />,
    route: Route,
  },
  {
    path: "/maintenance",
    name: "Maintenance",
    element: <Maintenance />,
    route: Route,
  },
  {
    path: "/coming-soon",
    name: "Coming Soon",
    element: <ComingSoon />,
    route: Route,
  },
  {
    path: "/error-404",
    name: "Error - 404",
    element: <Error404 />,
    route: Route,
  },
  {
    path: "/error-500",
    name: "Error - 500",
    element: <Error500 />,
    route: Route,
  },
];

// flatten the list of all nested routes
const flattenRoutes = (routes) => {
  let flatRoutes = [];

  routes = routes || [];

  routes.forEach((item) => {
    flatRoutes.push(item);

    if (typeof item.children !== "undefined") {
      flatRoutes = [...flatRoutes, ...flattenRoutes(item.children)];
    }
  });

  return flatRoutes;
};

// All routes
const authProtectedRoutes = [
  dashboardRoutes,
  ...appRoutes,
  customPagesRoutes,
  tableRoutes,
  uiRoutes,
  chartRoutes,
];

const publicRoutes = [...authRoutes, ...otherPublicRoutes];

const authProtectedFlattenRoutes = flattenRoutes([...authProtectedRoutes]);

const publicProtectedFlattenRoutes = flattenRoutes([...publicRoutes]);

export {
  publicRoutes,
  authProtectedRoutes,
  authProtectedFlattenRoutes,
  publicProtectedFlattenRoutes,
};
