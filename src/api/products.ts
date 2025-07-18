import axios from "axios";

// Types
import type {
  IProductAddCart,
  IProductCategory,
  IProductFilters,
  IProductOrder,
  IProductPagination,
  IProductSortBy,
} from "types/api/products";

// Utils
import { BASE_URL, EndPoints } from "@utils/endpoints";
import { buildProductQueryParams } from "@utils/helper";

const api = axios.create({ baseURL: BASE_URL });

export const getAllProducts = () => {
  return api.get(EndPoints.Products);
};

export const getAllProductsSorted = (
  sortBy: IProductSortBy,
  order: IProductOrder,
) => {
  return api.get(`${EndPoints.Products}?sortBy=${sortBy}&order=${order}`);
};

export const getProductsByCategory = (props: IProductCategory) => {
  const { category, ...rest } = props;
  const params = buildProductQueryParams(rest);
  return api.get(`${EndPoints.ProductsByCategory}/${category}?${params}`);
};

export const getFilteredProducts = (props: IProductFilters) => {
  const params = buildProductQueryParams(props);
  const finalEndpoint = `${EndPoints.Products}?${params}`;
  return api.get(finalEndpoint);
};

export const getPaginatedProducts = (props: IProductPagination) => {
  const { limit, skip } = props;
  return api.get(`${EndPoints.Products}?limit=${limit}&skip=${skip}`);
};

export const getProductCategoryList = () => {
  return api.get(EndPoints.ProductsCategoryList);
};

export const getSearchProduct = (props: IProductFilters) => {
  const params = buildProductQueryParams(props);
  return api.get(`${EndPoints.ProductsSearch}?${params}`);
};

export const getSingleProduct = (id: string) => {
  return api.get(`${EndPoints.Products}/${id}`);
};

export const getCartProducts = () => {
  return api.get(EndPoints.Carts);
};

export const getCartProductsByUser = (id: number) => {
  return api.get(`${EndPoints.Carts}/${id}`);
};

export const addNewProductToCard = (data: IProductAddCart) => {
  return api.post(EndPoints.CartsAdd, data);
};

export const removeCartProduct = (id: number) => {
  return api.delete(`${EndPoints.Carts}/${id}`);
};
