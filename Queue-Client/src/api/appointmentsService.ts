import api from "./axios";

export const getAppointments = () =>
  api.get("/Appointments");

export const createAppointment = (appointment:any) =>
  api.post("/Appointments", appointment);

export const updateAppointment = (id:number,data:any) =>
  api.put(`/Appointments/${id}`, data);

export const deleteAppointment = (id:number) =>
  api.delete(`/Appointments/${id}`);

export const getAppointment = (
  id:number
) =>
  api.get(`/Appointments/${id}`);