import api from "./axios";

export const sendMessage = async (message) => {
  const response = await api.post("/v1/chat/message", {
    message,
  });

  return response.data;
};
