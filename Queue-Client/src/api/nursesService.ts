import api from "./axios";

export const getNurses = () =>
  api.get("/Nurses");

export const createNurse = (nurse:any) =>
  api.post("/Nurses", nurse);

export const updateNurse = (id:number,nurse:any) =>
  api.put(`/Nurses/${id}`, nurse);

export const getNurse = (id: number) =>
  api.get(`/Nurses/${id}`);