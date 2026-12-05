import api from "./axios";

export const getAppointments = async () => {
  const response = await api.get("/appointment/list");
  return response.data;
};

export const getAppointmentById = async (appointmentId) => {
  const response = await api.get(`/appointment/${appointmentId}`);
  return response.data;
};

export const createAppointment = async (data) => {
  const response = await api.post("/appointment/save", data);
  return response.data;
};

export const updateAppointment = async (appointmentId, data) => {
  const response = await api.patch(`/appointment/${appointmentId}`, data);
  return response.data;
};

export const deleteAppointment = async (appointmentId) => {
  const response = await api.delete(`/appointment/${appointmentId}`);
  return response.data;
};
