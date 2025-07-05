export const QUOTE_TABS = {
  GET_ALL: { key: "1", label: "Get All" },
  GET_SINGLE_QUOTE: { key: "2", label: "Get Single Quote" },
  GET_RANDOM_QUOTE: { key: "3", label: "Get Random Quote" },
} as const;

export const TODOS_TABS = {
  GET_ALL: { key: "1", label: "Get All" },
  GET_SINGLE_TODO: { key: "2", label: "Get Single Todo" },
  GET_TODO_BY_USER: { key: "3", label: "Get Todo by User" },
  GET_RANDOM_TODO: { key: "4", label: "Get Random Todo" },
  LIMIT_AND_SKIP: { key: "5", label: "Custom Pagination" },
} as const;
