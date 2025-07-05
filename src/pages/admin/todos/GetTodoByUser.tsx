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
import { getTodoByUser } from "@api/todos";

// Utils
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import messages from "@utils/messages";

// Components
import TodoStatusIcon from "@components/utils/TodoStatusIcon";

type FieldType = {
  userID: number;
};

const GetTodoByUser = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [todosList, setTodosList] = useState<ITodoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [userID, setUserID] = useState<number>(1);

  const fetchTodoByUser = async () => {
    setLoading(true);
    try {
      const response = await getTodoByUser(userID);
      if (response.status === Status.Success) {
        const todo = response.data.todos;
        setTodosList(todo);
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error: any) {
      setTodosList([]);
      console.error(error);
      messageApi.error({
        type: "error",
        content: error.response.data.message,
      });
    }
    setLoading(false);
  };

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    setUserID(values.userID);
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (error) => {
    console.log("Failed:", error);
    messageApi.error({
      type: "error",
      content: messages.validations.static.fillForm,
    });
  };

  useEffect(() => {
    fetchTodoByUser();
  }, [userID]);

  return (
    <Flex gap="middle" vertical>
      {contextHolder}
      <Form
        initialValues={{ userID: userID }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        layout="inline"
      >
        <Form.Item<FieldType>
          label="User ID"
          name="userID"
          rules={[{ required: true, message: messages.validations.required() }]}
        >
          <InputNumber min={1} max={2540} />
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

export default GetTodoByUser;
