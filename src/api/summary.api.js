import api from "./axios";

export const getSummary = async () => {
  const response = await api.get("/summary/get");
  return response.data;
};

export const generateSummary = async () => {
  const response = await api.post("/summary/update");
  return response.data;
};
