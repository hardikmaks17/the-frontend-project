import axios from "axios";

// Types
import type { IAuthLogin, IAuthSignup } from "types/api/auth";

// Utils
import { BASE_URL, EndPoints } from "@utils/endpoints";

const api = axios.create({ baseURL: BASE_URL });

export const loginUser = (data: IAuthLogin) => {
  return api.post(EndPoints.AuthLogin, data);
};

export const signupUser = (data: Omit<IAuthSignup, "confirmPassword">) => {
  return api.post(EndPoints.AuthSignup, data);
};
