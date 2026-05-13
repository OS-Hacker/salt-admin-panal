const MENU_ITEMS = [
  {
    key: "menu",
    label: "Menu",
    isTitle: true,
  },
  {
    key: "dashboard",
    label: "Dashboard",
    isTitle: false,
    icon: "mgc_home_3_line",
    url: "/dashboard",
  },
  {
    key: "apps",
    label: "Apps",
    isTitle: true,
  },
  {
    key: "apps-calendar",
    label: "Calendar",
    isTitle: false,
    icon: "mgc_calendar_line",
    url: "/apps/calendar",
  },

  {
    key: "About-Us",
    label: "About-Us",
    isTitle: false,
    icon: "mgc_building_2_line",
    children: [
      {
        key: "Banner Details",
        label: "Banner Details",
        url: "/banner-details",
        parentKey: "About-Us",
      },
      {
        key: "About-Us Details",
        label: "About-Us Details",
        url: "/details",
        parentKey: "About-Us",
      },
    ],
  },

  {
    key: "custom",
    label: "Custom",
    isTitle: true,
  },
  {
    key: "auth",
    label: "Auth Pages",
    isTitle: false,
    icon: "mgc_user_3_line",
    children: [
      {
        key: "auth-login",
        label: "Login",
        url: "/auth/login",
        parentKey: "auth",
      },
      {
        key: "auth-register",
        label: "Register",
        url: "/auth/register",
        parentKey: "auth",
      },
      {
        key: "auth-recover-password",
        label: "Recover Password",
        url: "/auth/recover-password",
        parentKey: "auth",
      },
      {
        key: "auth-lock-screen",
        label: "Lock Screen",
        url: "/auth/lock-screen",
        parentKey: "auth",
      },
    ],
  },

  {
    key: "pages",
    label: "Extra Pages",
    isTitle: false,
    icon: "mgc_box_3_line",
    children: [
      {
        key: "pages-starter",
        label: "Starter Page",
        url: "/pages/starter",
        parentKey: "pages",
      },
      {
        key: "pages-timeline",
        label: "Timeline",
        url: "/pages/timeline",
        parentKey: "pages",
      },
      {
        key: "pages-invoice",
        label: "Invoice",
        url: "/pages/invoice",
        parentKey: "pages",
      },
      {
        key: "pages-gallery",
        label: "Gallery",
        url: "/pages/gallery",
        parentKey: "pages",
      },
      {
        key: "pages-faq",
        label: "FAQs",
        url: "/pages/faqs",
        parentKey: "pages",
      },
      {
        key: "pages-pricing",
        label: "Pricing",
        url: "/pages/pricing",
        parentKey: "pages",
      },
      {
        key: "pages-maintenance",
        label: "Maintenance",
        url: "/maintenance",
        parentKey: "pages",
      },
      {
        key: "pages-comingsoon",
        label: "Coming Soon",
        url: "/coming-soon",
        parentKey: "pages",
      },
      {
        key: "error-404",
        label: "Error 404",
        url: "/error-404",
        parentKey: "pages",
      },
      {
        key: "error-500",
        label: "Error 500",
        url: "/error-500",
        parentKey: "pages",
      },
    ],
  },

  {
    key: "elements",
    label: "Elements",
    isTitle: true,
  },

  {
    key: "components",
    label: "Components",
    isTitle: false,
    icon: "mgc_classify_2_line",
    children: [
      {
        key: "ui-accordions",
        label: "Accordions",
        url: "/ui/accordions",
        parentKey: "components",
      },
      {
        key: "ui-alerts",
        label: "Alerts",
        url: "/ui/alerts",
        parentKey: "components",
      },
      {
        key: "ui-buttons",
        label: "Buttons",
        url: "/ui/buttons",
        parentKey: "components",
      },
      {
        key: "ui-cards",
        label: "Cards",
        url: "/ui/cards",
        parentKey: "components",
      },
      {
        key: "ui-dropdowns",
        label: "Dropdowns",
        url: "/ui/dropdowns",
        parentKey: "components",
      },
    ],
  },
];

export { MENU_ITEMS };
