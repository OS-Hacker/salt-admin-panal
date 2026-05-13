import { useEffect, Suspense } from "react";
import { useSelector } from "react-redux";

// utils
import { changeHTMLAttribute } from "../utils/layout";

const loading = () => <div />;

const DefaultLayout = (props) => {
  const { layoutTheme } = useSelector((state) => ({
    layoutTheme: state.Layout.layoutTheme,
  }));

  useEffect(() => {
    changeHTMLAttribute("data-mode", layoutTheme);
  }, [layoutTheme]);

  const children = props.children || null;

  return (
    <>
      <Suspense fallback={loading()}>{children}</Suspense>
    </>
  );
};

export default DefaultLayout;
