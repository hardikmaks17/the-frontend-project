import { useEffect, useState } from "react";
import {
  Button,
  Empty,
  Flex,
  Form,
  InputNumber,
  List,
  message,
  Skeleton,
} from "antd";

// Types
import type { FormProps } from "antd";
import type { ITodoItem } from "types/api/todos";

// Apis
import { getSingleTodo } from "@api/todos";

// Utils
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import messages from "@utils/messages";

// Components
import TodoStatusIcon from "@components/utils/TodoStatusIcon";

type FieldType = {
  todoID: number;
};

const GetSingleTodo = () => {
  const [todosList, setTodosList] = useState<ITodoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [todoID, setTodoID] = useState<number>(1);

  const fetchSingleTodo = async () => {
    setLoading(true);
    try {
      const response = await getSingleTodo(todoID);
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

  const [messageApi, contextHolder] = message.useMessage();

  const openNotification = () => {
    messageApi.error({
      type: "error",
      content: messages.validations.static.fillForm,
    });
  };

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    setTodoID(values.todoID);
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (error) => {
    console.error("Failed:", error);
    openNotification();
  };

  useEffect(() => {
    fetchSingleTodo();
  }, [todoID]);

  return (
    <Flex gap="middle" vertical>
      {contextHolder}
      <Form
        initialValues={{ todoID: todoID }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        layout="inline"
      >
        <Form.Item<FieldType>
          label="Todo ID"
          name="todoID"
          rules={[{ required: true, message: messages.validations.required() }]}
        >
          <InputNumber min={1} max={254} />
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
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

export default GetSingleTodo;
