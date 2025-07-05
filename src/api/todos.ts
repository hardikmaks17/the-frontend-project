import axios from "axios";

// Utils
import { BASE_URL, EndPoints } from "@utils/endpoints";

const api = axios.create({ baseURL: BASE_URL });

export const getAllTodos = () => {
  return api.get(EndPoints.Todos);
};

export const getSingleTodo = (id: number) => {
  return api.get(`${EndPoints.Todos}/${id}`);
};

export const getTodoByUser = (id: number) => {
  return api.get(`${EndPoints.TodosUser}/${id}`);
};
export const getRandomTodo = () => {
  return api.get(EndPoints.TodosRandom);
};

export const limitAndSkipTodo = (limit: number, skip: number) => {
  return api.get(`${EndPoints.Todos}?limit=${limit}&skip=${skip}`);
};
