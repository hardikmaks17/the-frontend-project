import axios from "axios";

// Utils
import { BASE_URL, EndPoints } from "@utils/endpoints";

const api = axios.create({ baseURL: BASE_URL });

export const getAllQuotes = () => {
  return api.get(EndPoints.Quotes);
};

export const getSingleQuote = (id: number) => {
  return api.get(`${EndPoints.Quotes}/${id}`);
};

export const getRandomQuote = () => {
  return api.get(EndPoints.QuotesRandom);
};
