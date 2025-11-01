const API_BASE_URL = import.meta.env.DEV
  ? ""
  : "https://assignment.8848digitalerp.com";

const getToken = () => {
  return sessionStorage.getItem("access_token");
};

const setToken = (token) => {
  sessionStorage.setItem("access_token", token);
};

const removeToken = () => {
  sessionStorage.removeItem("access_token");
};

export const loginUser = async (email, password) => {
  const response = await fetch(
    `${API_BASE_URL}/api/method/assignment.API.access_token.get_access_token?usr=${encodeURIComponent(
      email
    )}&pwd=${encodeURIComponent(password)}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (data.message && data.message.msg === "error") {
    throw new Error(data.message.error || "Incorrect User or Password");
  }

  if (data.message && data.message.access_token) {
    setToken(data.message.access_token);
    return data.message;
  }

  if (!response.ok) {
    throw new Error(data.message?.error || "Login failed");
  }

  throw new Error("Invalid response from server");
};

export const getAllUsers = async () => {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `token ${token}`;
  }

  const response = await fetch(
    `${API_BASE_URL}/api/method/assignment.API.all_users_api.get_user`,
    {
      method: "GET",
      headers: headers,
    }
  );

  const data = await response.json();

  if (data.message && data.message.msg === "error") {
    throw new Error(data.message.error || "Failed to fetch users");
  }

  if (!response.ok) {
    throw new Error(data.message?.error || "Failed to fetch users");
  }

  return data.message || [];
};

export const getSingleUser = async (userName) => {
  const token = getToken();
  if (!token) {
    throw new Error("No access token found. Please login.");
  }

  const response = await fetch(
    `${API_BASE_URL}/api/method/assignment.API.specific_user.get_specific?name=${encodeURIComponent(
      userName
    )}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `token ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch user data");
  }

  const data = await response.json();
  return data.message || null;
};

export const updateUser = async (userName, userData) => {
  const token = getToken();
  if (!token) {
    throw new Error("No access token found. Please login.");
  }

  const response = await fetch(
    `${API_BASE_URL}/api/resource/Assignment/${encodeURIComponent(userName)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `token ${token}`,
      },
      body: JSON.stringify(userData),
    }
  );

  const data = await response.json();

  if (data.message && data.message.exc_type) {
    throw new Error(data.message.exc || "Failed to update user");
  }

  if (!response.ok) {
    throw new Error(data.message?.exc || "Failed to update user");
  }

  return data.data || data.message;
};

export const logout = () => {
  removeToken();
};

export const isAuthenticated = () => {
  return !!getToken();
};
