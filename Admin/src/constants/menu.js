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

  // home
  {
    key: "Home",
    label: "Home",
    isTitle: false,
    icon: "mgc_home_3_line",
    children: [
      {
        key: "Banner Details",
        label: "Banner Details",
        url: "/home/banner-details",
        parentKey: "Home",
      },
      {
        key: "Discount Offer",
        label: "Discount Offer",
        url: "/home/offer",
        parentKey: "Home",
      },
      {
        key: "Our Client",
        label: "Our Client",
        url: "/home/client",
        parentKey: "Home",
      },
      {
        key: "Social Media",
        label: "Social Media",
        url: "/home/Media",
        parentKey: "Home",
      },
      {
        key: "Advertising Banner",
        label: "Advertising Banner",
        url: "/home/Advertising",
        parentKey: "Home",
      },
    ],
  },

  // about
  {
    key: "about-us",
    label: "About",
    isTitle: false,
    icon: "mgc_information_line",

    children: [
      {
        key: "about-banner-details",
        label: "Banner Details",
        url: "/about/banner-details",
        parentKey: "about-us",
      },

      {
        key: "about-details",
        label: "About Details",
        url: "/about/details",
        parentKey: "about-us",
      },
    ],
  },

  // product page
  {
    key: "Product",
    label: "Product",
    isTitle: false,
    icon: "mgc_box_3_line",
    url: "/product-details",
  },
  // master/category
  {
    key: "Master",
    label: "Master",
    isTitle: false,
    icon: "mgc_grid_line",
    url: "/category-page",
  },

  // blog
  {
    key: "blog",
    label: "Blog",
    isTitle: false,
    icon: "mgc_book_6_line",

    children: [
      {
        key: "blog-banner-details",
        label: "Banner Details",
        url: "/blog/banner-details",
        parentKey: "blog",
      },

      {
        key: "blog-details",
        label: "Blog Details",
        url: "/blog/details",
        parentKey: "blog",
      },
    ],
  },

  // contect
  {
    key: "Contect",
    label: "Contect",
    isTitle: false,
    icon: "mgc_phone_line",

    children: [
      {
        key: "contect-banner-details",
        label: "Banner Details",
        url: "/contect/banner-details",
        parentKey: "contect",
      },

      {
        key: "contect-details",
        label: "Contect Details",
        url: "/contect/details",
        parentKey: "contect",
      },
    ],
  },

  // FAQ
  {
    key: "FAQ",
    label: "FAQ",
    isTitle: false,
    icon: "mgc_question_line",

    children: [
      {
        key: "faq-banner-details",
        label: "Banner Details",
        url: "/faq/banner-details",
        parentKey: "faq",
      },

      {
        key: "faq-details",
        label: "FAQ Details",
        url: "/faq/details",
        parentKey: "faq",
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
