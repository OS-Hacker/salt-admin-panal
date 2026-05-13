import React, { Suspense, useEffect } from "react";

// redux
import { useDispatch, useSelector } from "react-redux";

// hooks
import { useViewPort } from "../hooks";
import { changeHTMLAttribute } from "../utils/layout";
import { changeSideBarType } from "../redux/actions";
import { Preloader } from "../components";

// constants
import * as layoutConstants from "../constants/layout";

// lazy components
const Topbar = React.lazy(() => import("./Topbar"));
const LeftSideBar = React.lazy(() => import("./LeftSideBar"));
const Footer = React.lazy(() => import("./Footer"));
const RightSideBar = React.lazy(() => import("./RightSideBar"));

const loading = () => <div />;

const VerticalLayout = ({ children }) => {
  const dispatch = useDispatch();
  const { width } = useViewPort();

  const {
    layoutTheme,
    layoutDirection,
    layoutWidth,
    topBarTheme,
    sideBarTheme,
    sideBarType,
    layoutPosition,
  } = useSelector((state) => state.Layout);

  // HTML attributes sync
  useEffect(() => {
    changeHTMLAttribute("data-mode", layoutTheme);
  }, [layoutTheme]);

  useEffect(() => {
    changeHTMLAttribute("dir", layoutDirection);
  }, [layoutDirection]);

  useEffect(() => {
    changeHTMLAttribute("data-layout-width", layoutWidth);
  }, [layoutWidth]);

  useEffect(() => {
    changeHTMLAttribute("data-topbar-color", topBarTheme);
  }, [topBarTheme]);

  useEffect(() => {
    changeHTMLAttribute("data-menu-color", sideBarTheme);
  }, [sideBarTheme]);

  useEffect(() => {
    changeHTMLAttribute("data-sidenav-view", sideBarType);
  }, [sideBarType]);

  useEffect(() => {
    changeHTMLAttribute("data-layout-position", layoutPosition);
  }, [layoutPosition]);

  useEffect(() => {
    document.getElementsByTagName("html")[0].removeAttribute("data-layout");
  }, []);

  // responsive sidebar handling
  useEffect(() => {
    if (width <= 1140) {
      dispatch(
        changeSideBarType(layoutConstants.SideBarType.LEFT_SIDEBAR_TYPE_MOBILE),
      );
    } else {
      dispatch(
        changeSideBarType(
          layoutConstants.SideBarType.LEFT_SIDEBAR_TYPE_DEFAULT,
        ),
      );
    }
  }, [width, dispatch]);

  const isCondensed =
    sideBarType === layoutConstants.SideBarType.LEFT_SIDEBAR_TYPE_SMALL;

  const isLight =
    sideBarTheme === layoutConstants.SideBarTheme.LEFT_SIDEBAR_THEME_LIGHT;

  return (
    <Suspense fallback={loading()}>
      <div className="flex wrapper">
        <Suspense fallback={loading()}>
          <LeftSideBar isCondensed={isCondensed} isLight={isLight} />
        </Suspense>

        <div className="page-content">
          <Suspense fallback={loading()}>
            <Topbar />
          </Suspense>

          <main className="flex-grow p-6">
            <Suspense fallback={<Preloader />}>{children}</Suspense>
          </main>

          <Footer />
        </div>
      </div>

      <Suspense fallback={loading()}>
        <RightSideBar />
      </Suspense>
    </Suspense>
  );
};

export default VerticalLayout;
