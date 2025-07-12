import axios from "axios";

// Utils
import { BASE_URL, EndPoints } from "@utils/endpoints";

const api = axios.create({ baseURL: BASE_URL });

export const getAllProducts = () => {
  return api.get(EndPoints.Products);
};
