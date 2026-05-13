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

// ========================================================


// Home Pages
const HomeBannerDetails = React.lazy(
  () => import("../pages/apps/Home/BannerDetails"),
);
const ClientPage = React.lazy(() => import("../pages/apps/Home/Client"));
const OfferPage = React.lazy(() => import("../pages/apps/Home/Offer"));
const SocialMedia = React.lazy(() => import("../pages/apps/Home/SocialMedia"));
const AdvertisingPage = React.lazy(
  () => import("../pages/apps/Home/Advertising"),
);

// About Pages
const BannerDetails = React.lazy(
  () => import("../pages/apps/about/BannerDetails"),
);
const AboutDetails = React.lazy(
  () => import("../pages/apps/about/AboutDetails"),
);

// product page
const ProductDetails = React.lazy(
  () => import("../pages/apps/Product/ProductDetails"),
);

// master/category page
const CategoryPage = React.lazy(
  () => import("../pages/apps/Product/CategoryPage"),
);

// blog
const BlogBannerDetails = React.lazy(
  () => import("../pages/apps/blog/BlogBannerDetails"),
);
const BlogDetails = React.lazy(() => import("../pages/apps/blog/BlogDetails"));

// contect
const ContectBannerDetails = React.lazy(
  () => import("../pages/apps/Contect/ContectBannerDetails"),
);
const ContectDetails = React.lazy(
  () => import("../pages/apps/Contect/ContectDetails"),
);
// FAQ
const FAQPage = React.lazy(
  () => import("../pages/apps/FAQ/FAQPage"),
);
const FAQBanner = React.lazy(
  () => import("../pages/apps/FAQ/BannerDetails"),
);






// =================================================== 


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

// ── Home Routes ───────────────────────────────────────────────
const homeDetailRoute = {
  path: "/home",
  name: "Home",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "mgc_home_3_line",

  children: [
    {
      path: "/home/banner-details",
      name: "Banner Details",
      element: <HomeBannerDetails />,
      route: PrivateRoute,
    },

    {
      path: "/home/offer",
      name: "Discount Offer",
      element: <OfferPage />,
      route: PrivateRoute,
    },

    {
      path: "/home/client",
      name: "Our Client",
      element: <ClientPage />,
      route: PrivateRoute,
    },
    {
      path: "/home/media",
      name: "Social Media",
      element: <SocialMedia />,
      route: PrivateRoute,
    },

    {
      path: "/home/advertising",
      name: "Advertising Banner",
      element: <AdvertisingPage />,
      route: PrivateRoute,
    },
  ],
};

// about routes
const aboutDetailRoute = {
  path: "/about",
  name: "About Us",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "mgc_information_line",

  children: [
    {
      path: "/about/banner-details",
      name: "Banner Details",
      element: <BannerDetails />,
      route: PrivateRoute,
    },

    {
      path: "/about/details",
      name: "About Details",
      element: <AboutDetails />,
      route: PrivateRoute,
    },
  ],
};

// master page / category page
const MasterAppRoutes = {
  path: "/category-page",
  name: "category-page",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "mgc_grid_line",
  element: <CategoryPage />,
  header: "Apps",
};


// blog page
const BlogDetailRoute = {
  path: "/blog",
  name: "Blog",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "mgc_book_6_line",

  children: [
    {
      path: "/blog/banner-details",
      name: "Banner Details",
      element: <BlogBannerDetails />,
      route: PrivateRoute,
    },

    {
      path: "/blog/details",
      name: "blog Details",
      element: <BlogDetails />,
      route: PrivateRoute,
    },
  ],
};

// contect page
const ContectDetailRoute = {
  path: "/contect",
  name: "Contect",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "mgc_contacts_line",

  children: [
    {
      path: "/contect/banner-details",
      name: "Contect Details",
      element: <ContectBannerDetails />,
      route: PrivateRoute,
    },

    {
      path: "/contect/details",
      name: "Contect Details",
      element: <ContectDetails />,
      route: PrivateRoute,
    },
  ],
};
// contect page
const FAQPageRoute = {
  path: "/faq",
  name: "FAQ",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "mgc_question_line",

  children: [
    {
      path: "/faq/banner-details",
      name: "Faq Details",
      element: <FAQBanner />,
      route: PrivateRoute,
    },

    {
      path: "/faq/details",
      name: "FAQ Details",
      element: <FAQPage />,
      route: PrivateRoute,
    },
  ],
};




// product page
const productAppRoutes = {
  path: "/product-details",
  name: "product-details",
  route: PrivateRoute,
  roles: ["Admin"],
  icon: "mgc_box_3_line",
  element: <ProductDetails />,
  header: "Apps",
};


const appRoutes = [
  BlogDetailRoute,
  ContectDetailRoute,
  productAppRoutes,
  ticketsAppRoutes,
  FAQPageRoute,
  aboutDetailRoute,
  homeDetailRoute,
  MasterAppRoutes,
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
