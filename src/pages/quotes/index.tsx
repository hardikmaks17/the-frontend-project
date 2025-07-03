import { Tabs } from "antd";

// Types
import type { TabsProps } from "antd";

// Componets
import GetAll from "./GetAll";
import GetSingleQuote from "./GetSingleQuote";

const Index = () => {
  const onChange = (key: string) => {
    console.log(key);
  };

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: "Get All",
      children: <GetAll />,
    },
    {
      key: "2",
      label: "Get Single Quote",
      children: <GetSingleQuote />,
    },
    {
      key: "3",
      label: "Tab 3",
      children: "Content of Tab Pane 3",
    },
  ];

  return (
    <div>
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
  );
};

export default Index;
