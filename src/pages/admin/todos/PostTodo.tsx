import { useEffect, useState } from "react";
import {
  Button,
  Checkbox,
  Empty,
  Flex,
  Form,
  Input,
  List,
  message,
  Skeleton,
} from "antd";

// Types
import type { FormProps } from "antd";
import type { ITodoItem } from "types/api/todos";

// Apis
import { postNewTodo } from "@api/todos";

// Utils
import { tableDefaultPageSize, tableShowTotal } from "@utils/table";
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import messages from "@utils/messages";

// Components
import TodoStatusIcon from "@components/utils/TodoStatusIcon";

type FieldType = Pick<ITodoItem, "todo" | "completed">;

const initialTodo: ITodoItem = {
  id: 0,
  todo: "",
  completed: false,
  userId: 0,
};

const PostTodo = () => {
  const [todosList, setTodosList] = useState<ITodoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [todo, setTodo] = useState<ITodoItem>(initialTodo);
  const [todoID, setTodoID] = useState<number>(1);

  const USER_ID: number = 1;

  const [form] = Form.useForm();

  const addNewTodo = async () => {
    setLoading(true);
    try {
      const response = await postNewTodo(todo);
      if (response.status === Status.SuccessPost) {
        const updatedTodoList = [response.data, ...todosList];
        setTodosList(updatedTodoList);
        form.resetFields();
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error: any) {
      console.error(error);
      messageApi.error({
        type: "error",
        content: error.response.data.message,
      });
    }
    setLoading(false);
  };

  const [messageApi, contextHolder] = message.useMessage();

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    setTodo({
      id: todoID,
      todo: values.todo,
      completed: values.completed,
      userId: USER_ID,
    });
    setTodoID(todoID + 1);
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (error) => {
    console.error("Failed:", error);
    messageApi.error({
      type: "error",
      content: messages.validations.static.fillForm,
    });
  };

  useEffect(() => {
    if (todo) {
      addNewTodo();
    }
  }, [todo]);

  return (
    <Flex gap="middle" vertical>
      {contextHolder}
      <Form
        form={form}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        layout="inline"
      >
        <Form.Item<FieldType>
          label="Todo"
          name="todo"
          rules={[{ required: true, message: messages.validations.required() }]}
        >
          <Input autoFocus />
        </Form.Item>
        <Form.Item<FieldType>
          label="Completed"
          name="completed"
          valuePropName="checked"
        >
          <Checkbox />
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
          loading={loading}
          bordered
        />
      ) : (
        <Empty description={noDataFound("Todo")} />
      )}
    </Flex>
  );
};

export default PostTodo;
