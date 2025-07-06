import { Tabs } from "antd";

// Types
import type { TabsProps } from "antd";

// Utils
import { TODOS_TABS } from "@utils/tabs";

// Componets
import GetAll from "./GetAll";
import GetSingleTodo from "./GetSingleTodo";
import GetTodoByUser from "./GetTodoByUser";
import GetRandomTodo from "./GetRandomTodo";
import PostTodo from "./PostTodo";
import UpdateTodo from "./UpdateTodo";
import DeleteTodo from "./DeleteTodo";
import LimitAndSkip from "./LimitAndSkip";
import Playground from "./Playground";

const Index = () => {
  const items: TabsProps["items"] = [
    {
      key: TODOS_TABS.GET_ALL.key,
      label: TODOS_TABS.GET_ALL.label,
      children: <GetAll />,
    },
    {
      key: TODOS_TABS.GET_SINGLE_TODO.key,
      label: TODOS_TABS.GET_SINGLE_TODO.label,
      children: <GetSingleTodo />,
    },
    {
      key: TODOS_TABS.GET_TODO_BY_USER.key,
      label: TODOS_TABS.GET_TODO_BY_USER.label,
      children: <GetTodoByUser />,
    },
    {
      key: TODOS_TABS.GET_RANDOM_TODO.key,
      label: TODOS_TABS.GET_RANDOM_TODO.label,
      children: <GetRandomTodo />,
    },
    {
      key: TODOS_TABS.POST_TODO.key,
      label: TODOS_TABS.POST_TODO.label,
      children: <PostTodo />,
    },
    {
      key: TODOS_TABS.UPDATE_TODO.key,
      label: TODOS_TABS.UPDATE_TODO.label,
      children: <UpdateTodo />,
    },
    {
      key: TODOS_TABS.DELETE_TODO.key,
      label: TODOS_TABS.DELETE_TODO.label,
      children: <DeleteTodo />,
    },
    {
      key: TODOS_TABS.LIMIT_AND_SKIP.key,
      label: TODOS_TABS.LIMIT_AND_SKIP.label,
      children: <LimitAndSkip />,
    },
    {
      key: TODOS_TABS.PLAYGROUND.key,
      label: TODOS_TABS.PLAYGROUND.label,
      children: <Playground />,
    },
  ];

  return <Tabs items={items} />;
};

export default Index;
