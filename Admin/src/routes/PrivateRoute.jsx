import { Navigate } from "react-router-dom";

// helpers
import { APICore } from "../helpers/api/apiCore";

/**
 * Private Route forces the authorization before the route can be accessed
 */

const PrivateRoute = ({ component: Component, roles }) => {
  const api = new APICore();

  // not logged in
  if (api.isUserAuthenticated() === false) {
    return <Navigate to="/auth/login" replace />;
  }

  const loggedInUser = api.getLoggedInUser();

  // check role access
  if (roles && roles.indexOf(loggedInUser.role) === -1) {
    return <Navigate to="/" replace />;
  }

  // authorized
  return <Component />;
};

export default PrivateRoute;
