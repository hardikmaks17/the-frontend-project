export interface ITodoItem {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export type ITodoUpdateItem = Pick<ITodoItem, "todo" | "completed">;

export type ITodoAddItem = Pick<ITodoItem, "todo" | "completed">;

export interface ITodoDeleteItem extends ITodoItem {
  isDeleted?: boolean;
  deletedOn?: string;
}
