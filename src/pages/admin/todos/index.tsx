import { Tabs } from "antd";

// Types
import type { TabsProps } from "antd";

// Utils
import { TODOS_TABS } from "@utils/tabs";

// Componets
import GetAll from "./GetAll";
import GetSingleTodo from "./GetSingleTodo";
import GetRandomTodo from "./GetRandomTodo";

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
      key: TODOS_TABS.GET_RANDOM_TODO.key,
      label: TODOS_TABS.GET_RANDOM_TODO.label,
      children: <GetRandomTodo />,
    },
  ];

  return <Tabs items={items} />;
};

export default Index;
