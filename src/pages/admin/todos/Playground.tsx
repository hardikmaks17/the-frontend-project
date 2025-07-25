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
import type {
  ITodoDeleteItem,
  ITodoItem,
  ITodoUpdateItem,
} from "types/api/todos";

// Assets
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

// Apis
import { deleteTodo, getAllTodos, postNewTodo, updateTodo } from "@api/todos";

// Utils
import { tableDefaultPageSize, tableShowTotal } from "@utils/table";
import { Status } from "@utils/constants";
import { noDataFound } from "@utils/helper";
import messages from "@utils/messages";

// Components
import TodoStatusIcon from "@components/utils/TodoStatusIcon";
import validations from "@utils/messages/validations";

const initialTodo: ITodoItem = {
  id: 0,
  todo: "",
  completed: false,
  userId: 0,
};

const Playground = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [todosList, setTodosList] = useState<ITodoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [total, setTotal] = useState<number>(0);
  const [todoID, setTodoID] = useState<string>("");
  const [todo, setTodo] = useState<ITodoItem>(initialTodo);
  const [actionType, setActionType] = useState<"add" | "update">("add");

  const [form] = Form.useForm();

  const USER_ID: number = 1;

  const fetchAllTodos = async () => {
    try {
      const response = await getAllTodos();
      if (response.status === Status.Success) {
        setTodosList(response.data.todos);
        setTotal(response.data.total);
        setLoading(false);
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error: any) {
      console.error(error);
      messageApi.error({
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
        setActionType("add");
        messageApi.success({
          content: messages.api.success.updated(messages.labels.todo),
        });
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error: any) {
      console.error(error);
      messageApi.error({
        content:
          validations.static.todoIdNotFound === error.response.data.message
            ? validations.static.apiLimitation
            : error.response.data.message,
      });
    }
    setLoading(false);
  };

  const onFinish: FormProps<ITodoUpdateItem>["onFinish"] = (values) => {
    if (actionType === "update") {
      handleUpdateTodo(values);
    } else {
      setTodoID(total + todoID + 1);
      setTodo({
        id: Number(total + todoID + 1),
        todo: values.todo,
        completed: values.completed,
        userId: USER_ID,
      });
    }
  };

  const onFinishFailed: FormProps<ITodoUpdateItem>["onFinishFailed"] = (
    error,
  ) => {
    console.error("Failed:", error);
    messageApi.error({
      content: messages.validations.static.fillForm,
    });
  };

  const addNewTodo = async () => {
    setLoading(true);
    setActionType("add");
    try {
      const response = await postNewTodo(todo);
      if (response.status === Status.SuccessPost) {
        const updatedTodoList = [response.data, ...todosList];
        setTodosList(updatedTodoList);
        form.resetFields();
        messageApi.success({
          content: messages.api.success.added(messages.labels.todo),
        });
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error: any) {
      console.error(error);
      messageApi.error({
        content: error.response.data.message,
      });
    }
    setLoading(false);
  };

  const handleEditButton = (data: ITodoItem) => {
    setTodoID(String(data.id));
    setActionType("update");
    form.setFieldsValue({ todo: data.todo, completed: data.completed });
  };

  const handleDeleteButton = async (id: ITodoDeleteItem["id"]) => {
    setLoading(true);
    try {
      const response = await deleteTodo(id);
      if (response.status === Status.Success) {
        const updatedTodosList = todosList.filter((todo) => todo.id !== id);
        setTodosList(updatedTodosList);
        messageApi.success({
          content: messages.api.success.deleted(messages.labels.todo),
        });
      } else {
        console.log(response.status, response.statusText);
      }
    } catch (error: any) {
      console.error(error);
      messageApi.error({
        content:
          validations.static.todoIdNotFound === error.response.data.message
            ? validations.static.apiLimitation
            : error.response.data.message,
      });
    }
    setLoading(false);
  };

  const handleResetButton = () => {
    setTodoID("");
    setTodo(initialTodo);
    setActionType("add");
    form.resetFields();
  };

  useEffect(() => {
    if (todo && todoID) {
      addNewTodo();
    }
  }, [todo]);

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
          <Button type="primary" htmlType="submit">
            {actionType === "update" ? "Update" : "Add"}
          </Button>
        </Form.Item>
        <Form.Item label={null}>
          <Button type="dashed" onClick={handleResetButton}>
            Reset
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
                  color="blue"
                  variant="filled"
                  onClick={() => {
                    handleEditButton(item);
                  }}
                >
                  <EditOutlined />
                </Button>,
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

export default Playground;
