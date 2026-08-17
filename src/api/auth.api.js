import api from "./axios";

export const signup = async (userData) => {
  const response = await api.post("/auth/signup", userData);

  return response.data;
};

export const login = async (payload) => {
  try {
    const { data } = await api.post("/auth/login", payload);

    return data;
  } catch (error) {
    throw error;
  }
};

export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};

export const updateCurrentUser = async (data) => {
  const response = await api.patch("/profile/update", data);

  return response.data;
};
