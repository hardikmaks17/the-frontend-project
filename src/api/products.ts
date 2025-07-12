import axios from "axios";

// Utils
import { BASE_URL, EndPoints } from "@utils/endpoints";

const api = axios.create({ baseURL: BASE_URL });

export const getAllProducts = () => {
  return api.get(EndPoints.Products);
};

export const getPaginatedProducts = (limit: number, skip: number) => {
  return api.get(`${EndPoints.Products}?limit=${limit}&skip=${skip}`);
};

export const getProductCategoryList = () => {
  return api.get(EndPoints.ProductsCategoryList);
};
