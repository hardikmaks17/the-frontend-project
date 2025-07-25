import { useEffect, useState } from "react";
import { Empty, List, Skeleton } from "antd";

// Types
import type { ITodoItem } from "types/api/todos";
import type { PaginationProps } from "antd";

// Apis
import { limitAndSkipTodo } from "@api/todos";

// Utils
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import {
  tableDefaultPageSize,
  tablePageSizeOptions,
  tableShowTotal,
} from "@utils/table";

// Components
import TodoStatusIcon from "@components/utils/TodoStatusIcon";

const LimitAndSkip = () => {
  const [totalTodos, setTotalTodos] = useState<number>(0);
  const [limit, setLimit] = useState<number>(tableDefaultPageSize);
  const [skip, setSkip] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(tableDefaultPageSize);
  const [todosList, setTodosList] = useState<ITodoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchTodos = async () => {
    try {
      const response = await limitAndSkipTodo(limit, skip);
      if (response.status === Status.Success) {
        setTodosList(response.data.todos);
        setTotalTodos(response.data.total);
        setLimit(response.data.limit);
        setSkip(response.data.skip);
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const handleTableOnChange: PaginationProps["onChange"] = (page, pageSize) => {
    setLimit(pageSize);
    setSkip(pageSize * (page - 1));
  };

  const handleTableOnShowSizeChange: PaginationProps["onShowSizeChange"] = (
    _current,
    size,
  ) => {
    setPageSize(size);
    setLimit(size);
  };

  useEffect(() => {
    fetchTodos();
  }, [limit, skip]);

  return (
    <div>
      {loading ? (
        <Skeleton loading={loading} active />
      ) : todosList.length > 0 ? (
        <List
          size="large"
          pagination={{
            total: totalTodos,
            pageSize: pageSize,
            defaultPageSize: tableDefaultPageSize,
            pageSizeOptions: tablePageSizeOptions,
            showSizeChanger: true,
            onChange: handleTableOnChange,
            onShowSizeChange: handleTableOnShowSizeChange,
            showTotal: () =>
              tableShowTotal(totalTodos, [skip + 1, skip + limit]),
          }}
          dataSource={todosList}
          loading={loading}
          renderItem={(item: ITodoItem) => (
            <List.Item key={item.id}>
              <List.Item.Meta
                avatar={<TodoStatusIcon status={item.completed} />}
                title={item.todo}
              />
            </List.Item>
          )}
          bordered
        />
      ) : (
        <Empty description={noDataFound("Todos")} />
      )}
    </div>
  );
};

export default LimitAndSkip;
