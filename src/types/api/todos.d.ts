export interface ITodoItem {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export type ITodoUpdateItem = Pick<ITodoItem, "todo" | "completed">;
