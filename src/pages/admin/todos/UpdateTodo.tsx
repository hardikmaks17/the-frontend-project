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
import type { ITodoItem, ITodoUpdateItem } from "types/api/todos";

// Assets
import { EditOutlined } from "@ant-design/icons";

// Apis
import { getAllTodos, updateTodo } from "@api/todos";

// Utils
import { tableDefaultPageSize, tableShowTotal } from "@utils/table";
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import messages from "@utils/messages";

// Components
import TodoStatusIcon from "@components/utils/TodoStatusIcon";

const UpdateTodo = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [todosList, setTodosList] = useState<ITodoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [todoID, setTodoID] = useState<string>("");

  const [form] = Form.useForm();

  const fetchAllTodos = async () => {
    try {
      const response = await getAllTodos();
      if (response.status === Status.Success) {
        setTodosList(response.data.todos);
        setLoading(false);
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
  };

  const handleUpdateTodo = async (data: ITodoUpdateItem) => {
    setLoading(true);
    try {
      const response = await updateTodo(todoID, data);
      if (response.status === Status.Success) {
        const updatedTodoList = todosList.map((todo) =>
          String(todo.id) === todoID ? { ...todo, ...response.data } : todo,
        );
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

  const onFinish: FormProps<ITodoUpdateItem>["onFinish"] = (values) => {
    handleUpdateTodo(values);
    setTodoID("");
  };

  const onFinishFailed: FormProps<ITodoUpdateItem>["onFinishFailed"] = (
    error,
  ) => {
    console.error("Failed:", error);
    messageApi.error({
      type: "error",
      content: messages.validations.static.fillForm,
    });
  };

  const handleEditButton = (data: ITodoItem) => {
    setTodoID(String(data.id));
    form.setFieldsValue({ todo: data.todo, completed: data.completed });
  };

  useEffect(() => {
    fetchAllTodos();
  }, []);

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
        <Form.Item<ITodoUpdateItem>
          label="Todo"
          name="todo"
          style={{ flexGrow: 0.3 }}
          rules={[{ required: true, message: messages.validations.required() }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<ITodoUpdateItem>
          label="Completed"
          name="completed"
          valuePropName="checked"
        >
          <Checkbox />
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit" disabled={!todoID}>
            Update
          </Button>
        </Form.Item>
      </Form>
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
            <List.Item
              key={item.id}
              actions={[
                <Button
                  onClick={() => {
                    handleEditButton(item);
                  }}
                >
                  <EditOutlined />
                </Button>,
              ]}
            >
              <List.Item.Meta
                avatar={<TodoStatusIcon status={item.completed} />}
                title={`${item.id} - ${item.todo}`}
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

export default UpdateTodo;
