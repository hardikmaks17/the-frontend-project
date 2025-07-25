// Types
import type { PaginationProps } from "antd";

export const tableDefaultPageSize: NonNullable<
  PaginationProps["defaultPageSize"]
> = 5;
export const tablePageSizeOptions: NonNullable<
  PaginationProps["pageSizeOptions"]
> = [5, 10, 20, 50, 100];
export const tableShowTotal: NonNullable<PaginationProps["showTotal"]> = (
  total,
  range,
) => `${range[0]}-${range[1]} of ${total} items`;
