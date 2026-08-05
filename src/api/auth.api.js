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
