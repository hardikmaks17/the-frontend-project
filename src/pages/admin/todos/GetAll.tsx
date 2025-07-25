import { useEffect, useState } from "react";
import { Empty, List, Skeleton } from "antd";

// Types
import type { ITodoItem } from "types/api/todos";

// Apis
import { getAllTodos } from "@api/todos";

// Utils
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import { tableDefaultPageSize, tableShowTotal } from "@utils/table";

// Components
import TodoStatusIcon from "@components/utils/TodoStatusIcon";

const GetAll = () => {
  const [todosList, setTodosList] = useState<ITodoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAllTodos = async () => {
    try {
      const response = await getAllTodos();
      if (response.status === Status.Success) {
        setTodosList(response.data.todos);
        setLoading(false);
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAllTodos();
  }, []);

  return (
    <div>
      {loading ? (
        <Skeleton loading={loading} active />
      ) : todosList.length > 0 ? (
        <List
          size="large"
          pagination={{
            total: todosList.length,
            showTotal: tableShowTotal,
            defaultPageSize: tableDefaultPageSize,
          }}
          dataSource={todosList}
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

export default GetAll;
