// import api from "./axios";
// import type { LoginRequest, RegisterRequest } from "../types/User";

// export const login = (data: LoginRequest) =>
//   api.post("/Auth/login", data);

// export const register = (data: RegisterRequest) =>
//   api.post("/Auth/register", data);


import api from "./axios";
import type {
  LoginRequest,
  RegisterRequest,
} from "../types/User";

export const login = (
  data: LoginRequest
) =>
  api.post(
    "/Auth/login",
    data
  );

export const register = (
  data: RegisterRequest
) =>
  api.post(
    "/Auth/register",
    data
  );