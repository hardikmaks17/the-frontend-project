import axios from "axios";

// Types
import type { ITodoItem } from "types/api/todos";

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

export const postNewTodo = (data: ITodoItem) => {
  return api.post(EndPoints.TodosAdd, data);
};

export const limitAndSkipTodo = (limit: number, skip: number) => {
  return api.get(`${EndPoints.Todos}?limit=${limit}&skip=${skip}`);
};
