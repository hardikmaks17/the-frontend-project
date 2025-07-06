import { useEffect, useState } from "react";
import { Button, Empty, List, message, Skeleton } from "antd";

// Types
import type { ITodoDeleteItem } from "types/api/todos";

// Assets
import { DeleteOutlined } from "@ant-design/icons";

// Apis
import { deleteTodo, getAllTodos } from "@api/todos";

// Utils
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import { tableDefaultPageSize, tableShowTotal } from "@utils/table";

// Components
import TodoStatusIcon from "@components/utils/TodoStatusIcon";

const DeleteTodo = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [todosList, setTodosList] = useState<ITodoDeleteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAllTodos = async () => {
    try {
      const response = await getAllTodos();
      if (response.status === Status.Success) {
        setTodosList(response.data.todos);
        setLoading(false);
      } else {
        console.log(response.status, response.statusText);
        messageApi.error({
          type: "error",
          content: response.statusText,
        });
      }
    } catch (error: any) {
      console.error(error);
      messageApi.error({
        type: "error",
        content: error.response.data.message,
      });
    }
  };

  const handleDeleteButton = async (id: ITodoDeleteItem["id"]) => {
    setLoading(true);
    try {
      const response = await deleteTodo(id);
      if (response.status === Status.Success) {
        const updatedTodosList = todosList.filter((todo) => todo.id !== id);
        setTodosList(updatedTodosList);
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAllTodos();
  }, []);

  return (
    <div>
      {contextHolder}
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
          renderItem={(item: ITodoDeleteItem) => (
            <List.Item
              key={item.id}
              actions={[
                <Button
                  color="red"
                  variant="filled"
                  onClick={() => {
                    handleDeleteButton(item.id);
                  }}
                >
                  <DeleteOutlined />
                </Button>,
              ]}
            >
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

export default DeleteTodo;
