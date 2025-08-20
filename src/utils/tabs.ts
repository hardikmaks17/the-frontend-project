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
  POST_TODO: { key: "5", label: "Post Todo" },
  UPDATE_TODO: { key: "6", label: "Update Todo" },
  DELETE_TODO: { key: "7", label: "Delete Todo" },
  LIMIT_AND_SKIP: { key: "8", label: "Custom Pagination" },
  PLAYGROUND: { key: "9", label: "Playground" },
} as const;

export const USERS_TABS = {
  GET_ALL: { key: "1", label: "Get All" },
} as const;
