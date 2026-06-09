import api from "./axios";

export const getBabies = () =>
  api.get("/Babies");

export const getBaby = (id:number) =>
  api.get(`/Babies/${id}`);

export const createBaby = (baby:any) =>
  api.post("/Babies", baby);

export const updateBaby = (id:number,baby:any) =>
  api.put(`/Babies/${id}`, baby);