import { Tabs } from "antd";

// Types
import type { TabsProps } from "antd";

// Utils
import { USERS_TABS } from "@utils/tabs";

// Componets
import GetAll from "./GetAll";

const Index = () => {
  const items: TabsProps["items"] = [
    {
      key: USERS_TABS.GET_ALL.key,
      label: USERS_TABS.GET_ALL.label,
      children: <GetAll />,
    },
  ];

  return <Tabs items={items} />;
};

export default Index;
