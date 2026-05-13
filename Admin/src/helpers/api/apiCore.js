import jwtDecode from "jwt-decode";
import axios from "axios";
import config from "../../config";

// content type
axios.defaults.headers.post["Content-Type"] = "application/json";
axios.defaults.baseURL = config.API_URL;

// intercepting to capture errors
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    let message;

    if (error?.response?.status === 404) {
      // window.location.href = '/not-found';
    } else if (error?.response?.status === 403) {
      window.location.href = "/access-denied";
    } else {
      switch (error?.response?.status) {
        case 401:
          message = "Invalid credentials";
          break;
        case 403:
          message = "Access Forbidden";
          break;
        case 404:
          message = "Sorry! the data you are looking for could not be found";
          break;
        default: {
          message = error?.response?.data?.message || error.message || error;
        }
      }
      return Promise.reject(message);
    }
  },
);

const AUTH_SESSION_KEY = "konrix_user";

/**
 * Sets the default authorization
 */
const setAuthorization = (token) => {
  if (token) {
    axios.defaults.headers.common["Authorization"] = "JWT " + token;
  } else {
    delete axios.defaults.headers.common["Authorization"];
  }
};

const getUserFromCookie = () => {
  const user = sessionStorage.getItem(AUTH_SESSION_KEY);
  return user ? JSON.parse(user) : null;
};

class APICore {
  // GET
  get = (url, params) => {
    let response;

    if (params) {
      const queryString = Object.keys(params)
        .map((key) => key + "=" + params[key])
        .join("&");

      response = axios.get(`${url}?${queryString}`, { params });
    } else {
      response = axios.get(url);
    }

    return response;
  };

  // GET FILE
  getFile = (url, params) => {
    let response;

    if (params) {
      const queryString = Object.keys(params)
        .map((key) => key + "=" + params[key])
        .join("&");

      response = axios.get(`${url}?${queryString}`, {
        responseType: "blob",
      });
    } else {
      response = axios.get(url, { responseType: "blob" });
    }

    return response;
  };

  // MULTIPLE GET
  getMultiple = (urls, params) => {
    const reqs = [];
    let queryString = "";

    if (params) {
      queryString = Object.keys(params)
        .map((key) => key + "=" + params[key])
        .join("&");
    }

    for (const url of urls) {
      reqs.push(axios.get(`${url}?${queryString}`));
    }

    return axios.all(reqs);
  };

  // CREATE
  create = (url, data) => axios.post(url, data);

  // PATCH
  updatePatch = (url, data) => axios.patch(url, data);

  // PUT
  update = (url, data) => axios.put(url, data);

  // DELETE
  delete = (url) => axios.delete(url);

  // CREATE WITH FILE
  createWithFile = (url, data) => {
    const formData = new FormData();

    for (const k in data) {
      formData.append(k, data[k]);
    }

    const config = {
      headers: {
        ...axios.defaults.headers,
        "content-type": "multipart/form-data",
      },
    };

    return axios.post(url, formData, config);
  };

  // UPDATE WITH FILE
  updateWithFile = (url, data) => {
    const formData = new FormData();

    for (const k in data) {
      formData.append(k, data[k]);
    }

    const config = {
      headers: {
        ...axios.defaults.headers,
        "content-type": "multipart/form-data",
      },
    };

    return axios.patch(url, formData, config);
  };

  // AUTH CHECK
  isUserAuthenticated = () => {
    const user = this.getLoggedInUser();

    if (!user) return false;

    const decoded = jwtDecode(user.token);
    const currentTime = Date.now() / 1000;

    if (decoded.exp < currentTime) {
      console.warn("access token expired");
      return false;
    }

    return true;
  };

  // SESSION STORAGE
  setLoggedInUser = (session) => {
    if (session) {
      sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
    } else {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    }
  };

  getLoggedInUser = () => getUserFromCookie();

  setUserInSession = (modifiedUser) => {
    const userInfo = sessionStorage.getItem(AUTH_SESSION_KEY);

    if (userInfo) {
      const { token, user } = JSON.parse(userInfo);
      this.setLoggedInUser({
        token,
        ...user,
        ...modifiedUser,
      });
    }
  };
}

// initialize auth header if user exists
const user = getUserFromCookie();

if (user?.token) {
  setAuthorization(user.token);
}

export { APICore, setAuthorization };
