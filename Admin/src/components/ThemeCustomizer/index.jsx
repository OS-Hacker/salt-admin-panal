import { useDispatch, useSelector } from "react-redux";
import {
  changeLayoutDirection,
  changeLayoutPosition,
  changeLayoutTheme,
  changeLayoutWidth,
  changeSideBarTheme,
  changeSideBarType,
  changeTopBarTheme,
} from "../../redux/actions";

import * as layoutConstants from "../../constants/layout";

import LayoutTheme from "./LayoutTheme";
import LayoutDirection from "./LayoutDirection";
import LayoutWidth from "./LayoutWidth";
import SideBarType from "./SideBarType";
import SideBarTheme from "./SideBarTheme";
import TopBarTheme from "./TopBarTheme";
import LayoutPosition from "./LayoutPosition";

import SimpleBar from "simplebar-react";

const ThemeCustomizer = ({ handleRightSideBar }) => {
  const dispatch = useDispatch();

  const {
    layoutTheme,
    layoutDirection,
    layoutWidth,
    topBarTheme,
    sideBarTheme,
    sideBarType,
    layoutPosition,
  } = useSelector((state) => ({
    layoutTheme: state.Layout.layoutTheme,
    layoutDirection: state.Layout.layoutDirection,
    layoutWidth: state.Layout.layoutWidth,
    topBarTheme: state.Layout.topBarTheme,
    sideBarTheme: state.Layout.sideBarTheme,
    sideBarType: state.Layout.sideBarType,
    layoutPosition: state.Layout.layoutPosition,
    isOpenRightSideBar: state.Layout.isOpenRightSideBar,
  }));

  const handleChangeLayoutTheme = (value) => {
    dispatch(
      changeLayoutTheme(
        value === "dark"
          ? layoutConstants.LayoutTheme.THEME_DARK
          : layoutConstants.LayoutTheme.THEME_LIGHT,
      ),
    );
  };

  const handleChangeLayoutDirection = (value) => {
    dispatch(
      changeLayoutDirection(
        value === "rtl"
          ? layoutConstants.LayoutDirection.RIGHT_TO_LEFT
          : layoutConstants.LayoutDirection.LEFT_TO_RIGHT,
      ),
    );
  };

  const handleChangeLayoutWidth = (value) => {
    dispatch(
      changeLayoutWidth(
        value === "boxed"
          ? layoutConstants.LayoutWidth.LAYOUT_WIDTH_BOXED
          : layoutConstants.LayoutWidth.LAYOUT_WIDTH_FLUID,
      ),
    );
  };

  const handleChangeTopBarTheme = (value) => {
    const map = {
      dark: layoutConstants.TopBarTheme.TOPBAR_DARK,
      brand: layoutConstants.TopBarTheme.TOPBAR_BRAND,
      gradient: layoutConstants.TopBarTheme.TOPBAR_GRADIENT,
      light: layoutConstants.TopBarTheme.TOPBAR_LIGHT,
    };

    dispatch(
      changeTopBarTheme(map[value] || layoutConstants.TopBarTheme.TOPBAR_LIGHT),
    );
  };

  const handleChangeSideBarTheme = (value) => {
    const map = {
      dark: layoutConstants.SideBarTheme.LEFT_SIDEBAR_THEME_DARK,
      brand: layoutConstants.SideBarTheme.LEFT_SIDEBAR_THEME_BRAND,
      gradient: layoutConstants.SideBarTheme.LEFT_SIDEBAR_THEME_GRADIENT,
      light: layoutConstants.SideBarTheme.LEFT_SIDEBAR_THEME_LIGHT,
    };

    dispatch(
      changeSideBarTheme(
        map[value] || layoutConstants.SideBarTheme.LEFT_SIDEBAR_THEME_LIGHT,
      ),
    );
  };

  const handleChangeSideBarType = (value) => {
    const map = {
      hover: layoutConstants.SideBarType.LEFT_SIDEBAR_TYPE_HOVER,
      "hover-active": layoutConstants.SideBarType.LEFT_SIDEBAR_TYPE_HOVERACTIVE,
      sm: layoutConstants.SideBarType.LEFT_SIDEBAR_TYPE_SMALL,
      md: layoutConstants.SideBarType.LEFT_SIDEBAR_TYPE_COMPACT,
      mobile: layoutConstants.SideBarType.LEFT_SIDEBAR_TYPE_MOBILE,
      hidden: layoutConstants.SideBarType.LEFT_SIDEBAR_TYPE_HIDDEN,
    };

    dispatch(
      changeSideBarType(
        map[value] || layoutConstants.SideBarType.LEFT_SIDEBAR_TYPE_DEFAULT,
      ),
    );
  };

  const handleChangeLayoutPosition = (value) => {
    dispatch(
      changeLayoutPosition(
        value === "scrollable"
          ? layoutConstants.LayoutPosition.POSITION_SCROLLABLE
          : layoutConstants.LayoutPosition.POSITION_FIXED,
      ),
    );
  };

  const reset = () => {
    handleChangeLayoutTheme("light");
    handleChangeLayoutDirection("ltr");
    handleChangeLayoutWidth("fluid");
    handleChangeTopBarTheme("light");
    handleChangeSideBarTheme("light");
    handleChangeSideBarType("default");
    handleChangeLayoutPosition("fixed");
  };

  return (
    <div>
      <div className="h-16 flex items-center text-gray-800 dark:text-white border-b border-dashed border-gray-900/10 dark:border-white/10 px-6 gap-3">
        <h5 className="text-base grow">Theme Settings</h5>

        <button type="button" className="p-2" onClick={reset}>
          <i className="mgc_refresh_1_line text-xl"></i>
        </button>

        <button type="button" onClick={handleRightSideBar}>
          <i className="mgc_close_line text-xl"></i>
        </button>
      </div>

      <SimpleBar className="h-[calc(100vh-64px)]">
        <div className="divide-y divide-dashed divide-slate-900/10 dark:divide-white/10">
          <LayoutTheme
            handleChangeLayoutTheme={handleChangeLayoutTheme}
            layoutTheme={layoutTheme}
            layoutConstants={layoutConstants.LayoutTheme}
          />

          <LayoutDirection
            handleChangeLayoutDirection={handleChangeLayoutDirection}
            layoutDirection={layoutDirection}
            layoutConstants={layoutConstants.LayoutDirection}
          />

          <LayoutWidth
            handleChangeLayoutWidth={handleChangeLayoutWidth}
            layoutWidth={layoutWidth}
            layoutConstants={layoutConstants.LayoutWidth}
          />

          <SideBarType
            handleChangeSideBarType={handleChangeSideBarType}
            sideBarType={sideBarType}
            layoutConstants={layoutConstants.SideBarType}
          />

          <SideBarTheme
            handleChangeSideBarTheme={handleChangeSideBarTheme}
            sideBarTheme={sideBarTheme}
            layoutConstants={layoutConstants.SideBarTheme}
          />

          <TopBarTheme
            handleChangeTopBarTheme={handleChangeTopBarTheme}
            topBarTheme={topBarTheme}
            layoutConstants={layoutConstants.TopBarTheme}
          />

          <LayoutPosition
            handleChangeLayoutPosition={handleChangeLayoutPosition}
            layoutPosition={layoutPosition}
            layoutConstants={layoutConstants.LayoutPosition}
          />
        </div>
      </SimpleBar>
    </div>
  );
};

export default ThemeCustomizer;
