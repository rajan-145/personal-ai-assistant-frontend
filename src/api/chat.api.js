import api from "./axios";

export const sendMessage = async (message) => {
  const response = await api.post("/chat/message", {
    message,
  });

  return response.data;
};
