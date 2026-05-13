import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { useViewPort } from "../hooks";
import { changeLayoutTheme, changeSideBarType } from "../redux/actions";

import { LayoutTheme, SideBarType } from "../constants/layout";

// components
import {
  TopBarSearch,
  LanguageDropdown,
  MaximizeScreen,
  NotificationDropdown,
  ProfileDropDown,
} from "../components";

// logos
import logoLight from "../assets/images/logo-light.png";
import logoDark from "../assets/images/logo-dark.png";
import logoSm from "../assets/images/logo-sm.png";

// avatars
import avatar2 from "../assets/images/users/avatar-2.jpg";
import avatar4 from "../assets/images/users/avatar-4.jpg";
import profilePic from "../assets/images/users/avatar-6.jpg";

/* ---------------- Notifications ---------------- */

const notifications = [
  {
    id: 1,
    text: "Datacorp",
    subText: "Caleb Flakelar commented on Admin",
    icon: "mgc_message_3_line text-lg",
    bgColor: "primary",
    createdAt: subtractHours(new Date(), 1),
  },
  {
    id: 2,
    text: "Admin",
    subText: "New user registered",
    icon: "mgc_user_add_line text-lg",
    bgColor: "info",
    createdAt: subtractHours(new Date(), 60),
  },
  {
    id: 3,
    text: "Cristina Pride",
    subText: "Hi, How are you? What about our next meeting",
    avatar: avatar2,
    createdAt: subtractHours(new Date(), 1440),
  },
  {
    id: 4,
    text: "Datacorp",
    subText: "Caleb Flakelar commented on Admin",
    icon: "mgc_message_1_line text-lg",
    bgColor: "primary",
    createdAt: subtractHours(new Date(), 2880),
  },
  {
    id: 5,
    text: "Karen Robinson",
    subText: "Wow ! this admin looks good and awesome design",
    avatar: avatar4,
    createdAt: subtractHours(new Date(), 2880),
  },
];

/* ---------------- Profile Menu ---------------- */

const profileMenus = [
  {
    label: "Gallery",
    icon: "mgc_pic_2_line me-2",
    redirectTo: "/pages/gallery",
  },
  {
    label: "Kanban",
    icon: "mgc_task_2_line me-2",
    redirectTo: "/apps/kanban",
  },
  {
    label: "Lock Screen",
    icon: "mgc_lock_line me-2",
    redirectTo: "/auth/lock-screen",
  },
];

/* ---------------- Utils ---------------- */

function subtractHours(date, minutes) {
  date.setMinutes(date.getMinutes() - minutes);
  return date;
}

/* ---------------- Component ---------------- */

const Topbar = () => {
  const dispatch = useDispatch();
  const { width } = useViewPort();

  const { layoutTheme, sideBarType } = useSelector((state) => ({
    layoutTheme: state.Layout.layoutTheme,
    sideBarType: state.Layout.sideBarType,
  }));

  /* ---------------- Sidebar logic ---------------- */

  const handleLeftMenuCallBack = () => {
    if (width < 1140) {
      if (sideBarType === SideBarType.LEFT_SIDEBAR_TYPE_MOBILE) {
        showLeftSideBarBackdrop();
        document.documentElement.classList.add("sidenav-enable");
      } else {
        dispatch(changeSideBarType(SideBarType.LEFT_SIDEBAR_TYPE_MOBILE));
      }
    } else if (sideBarType === SideBarType.LEFT_SIDEBAR_TYPE_SMALL) {
      dispatch(changeSideBarType(SideBarType.LEFT_SIDEBAR_TYPE_DEFAULT));
    } else if (sideBarType === SideBarType.LEFT_SIDEBAR_TYPE_MOBILE) {
      showLeftSideBarBackdrop();
      document.documentElement.classList.add("sidenav-enable");
      toggleBodyStyle(true);
    } else if (sideBarType === SideBarType.LEFT_SIDEBAR_TYPE_HIDDEN) {
      dispatch(changeSideBarType(SideBarType.LEFT_SIDEBAR_TYPE_DEFAULT));
      document.documentElement.classList.add("sidenav-enable");
    } else {
      dispatch(changeSideBarType(SideBarType.LEFT_SIDEBAR_TYPE_SMALL));
    }
  };

  function toggleBodyStyle(set) {
    if (!set) {
      document.body.removeAttribute("style");
    } else {
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = "16px";
    }
  }

  function showLeftSideBarBackdrop() {
    const backdrop = document.createElement("div");
    backdrop.id = "backdrop";
    backdrop.className =
      "transition-all fixed inset-0 z-40 bg-gray-900 bg-opacity-50 dark:bg-opacity-80";

    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", () => {
      document.documentElement.classList.remove("sidenav-enable");
      toggleBodyStyle(false);

      dispatch(changeSideBarType(SideBarType.LEFT_SIDEBAR_TYPE_MOBILE));

      hideLeftSideBarBackdrop();
    });
  }

  function hideLeftSideBarBackdrop() {
    const backdrop = document.getElementById("backdrop");

    document.documentElement.classList.remove("sidenav-enable");

    if (backdrop) {
      document.body.removeChild(backdrop);
      document.body.style.removeProperty("overflow");
    }
  }

  /* ---------------- Dark mode ---------------- */

  const toggleDarkMode = () => {
    if (layoutTheme === "dark") {
      dispatch(changeLayoutTheme(LayoutTheme.THEME_LIGHT));
    } else {
      dispatch(changeLayoutTheme(LayoutTheme.THEME_DARK));
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <header className="app-header flex items-center px-4 gap-3">
      <button
        id="button-toggle-menu"
        className="nav-link p-2"
        onClick={handleLeftMenuCallBack}
      >
        <span className="sr-only">Menu Toggle Button</span>
        <span className="flex items-center justify-center h-6 w-6">
          <i className="mgc_menu_line text-xl"></i>
        </span>
      </button>

      <Link to="/" className="logo-box">
        <div className="logo-light">
          <img src={logoLight} className="logo-lg h-6" alt="Light logo" />
          <img src={logoSm} className="logo-sm" alt="Small logo" />
        </div>

        <div className="logo-dark">
          <img src={logoDark} className="logo-lg h-6" alt="Dark logo" />
          <img src={logoSm} className="logo-sm" alt="Small logo" />
        </div>
      </Link>

      <TopBarSearch />
      <LanguageDropdown />
      <MaximizeScreen />
      <NotificationDropdown notifications={notifications} />

      <button
        id="light-dark-mode"
        type="button"
        className="nav-link p-2"
        onClick={toggleDarkMode}
      >
        <span className="sr-only">Light/Dark Mode</span>
        <span className="flex items-center justify-center h-6 w-6">
          <i className="mgc_moon_line text-2xl"></i>
        </span>
      </button>

      <ProfileDropDown profiliePic={profilePic} menuItems={profileMenus} />
    </header>
  );
};

export default Topbar;
