import { useEffect, useState } from "react";
import { Button, Empty, Flex, List, Skeleton } from "antd";

// Types
import type { ITodoItem } from "types/api/todos";

// Apis
import { getRandomTodo } from "@api/todos";

// Utils
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";

// Components
import TodoStatusIcon from "@components/utils/TodoStatusIcon";

const GetRandomTodo = () => {
  const [todosList, setTodosList] = useState<ITodoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchRandomTodo = async () => {
    try {
      const response = await getRandomTodo();
      if (response.status === Status.Success) {
        const todo = [response.data];
        setTodosList(todo);
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const handleGenerateNew = () => {
    setLoading(true);
    fetchRandomTodo();
  };

  useEffect(() => {
    fetchRandomTodo();
  }, []);

  return (
    <Flex gap="middle" vertical>
      <Flex justify="flex-end">
        <Button type="primary" onClick={handleGenerateNew}>
          Generate New Todo
        </Button>
      </Flex>
      {loading ? (
        <Skeleton loading={loading} paragraph={{ rows: 1 }} active />
      ) : todosList.length > 0 ? (
        <List
          size="large"
          dataSource={todosList}
          renderItem={(item: ITodoItem) => (
            <List.Item key={item.id}>
              <List.Item.Meta
                avatar={<TodoStatusIcon status={item.completed} />}
                title={item.todo}
              />
            </List.Item>
          )}
          loading={loading}
          bordered
        />
      ) : (
        <Empty description={noDataFound("Todo")} />
      )}
    </Flex>
  );
};

export default GetRandomTodo;
