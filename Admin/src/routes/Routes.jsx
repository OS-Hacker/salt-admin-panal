import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";

// redux
import { useSelector } from "react-redux";

// layouts
import DefaultLayout from "../layouts/Default";
import VerticalLayout from "../layouts/Vertical";

import { authProtectedFlattenRoutes, publicProtectedFlattenRoutes } from ".";

import { APICore } from "../helpers/api/apiCore";

const AllRoutes = (props) => {
  const { Layout } = useSelector((state) => ({
    Layout: state.Layout,
  }));

  const api = new APICore();

  return (
    <>
      <Routes>
        {/* Public Routes */}
        {publicProtectedFlattenRoutes.map((route, idx) => (
          <Route
            key={idx}
            path={route.path}
            element={
              <DefaultLayout {...props} layout={Layout}>
                {route.element}
              </DefaultLayout>
            }
          />
        ))}

        {/* Protected Routes */}
        {authProtectedFlattenRoutes.map((route, idx) => (
          <Route
            key={idx}
            path={route.path}
            element={
              api.isUserAuthenticated() === false ? (
                <Navigate to={`/auth/login?next=${route.path}`} replace />
              ) : (
                <VerticalLayout {...props}>{route.element}</VerticalLayout>
              )
            }
          />
        ))}

      </Routes>
    </>
  );
};

export default AllRoutes;
