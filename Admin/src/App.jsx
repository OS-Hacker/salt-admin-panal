import React from 'react';

import AllRoutes from "./routes/Routes";
import { ToastContainer, toast } from "react-toastify";

import { configureFakeBackend } from './helpers';

import "nouislider/distribute/nouislider.css";

import "./assets/scss/app.scss";
import "./assets/scss/icons.scss";

// configure fake backend
configureFakeBackend()

const App = () => {

  return (
    <>
      <React.Fragment>
        <AllRoutes />
        {/* Toastify */}
      <ToastContainer
        position={window.innerWidth < 768 ? "top-center" : "top-right"}
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
        draggable
        theme="colored"
        limit={3}
        toastClassName="text-sm rounded-xl"
        bodyClassName="text-sm font-medium"
      />
      </React.Fragment>
    </>
  );
}

export default App;
