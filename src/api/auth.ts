import axios from "axios";

// Types
import type { IAuthLogin } from "types/api/auth";

// Utils
import { BASE_URL, EndPoints } from "@utils/endpoints";

const api = axios.create({ baseURL: BASE_URL });

export const loginUser = (data: IAuthLogin) => {
  return api.post(EndPoints.AuthLogin, data);
};
