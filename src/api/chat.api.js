import api from "./axios";

export const sendMessage = async (message) => {
  const response = await api.post("/chat/message", {
    message,
  });

  return response.data;
};

export const getChatHistory = async () => {
  const response = await api.get("/chat");

  return response.data;
};
