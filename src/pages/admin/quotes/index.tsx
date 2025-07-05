import { Tabs } from "antd";

// Types
import type { TabsProps } from "antd";

// Utils
import { QUOTE_TABS } from "@utils/tabs";

// Componets
import GetAll from "./GetAll";
import GetSingleQuote from "./GetSingleQuote";
import GetRandomQuote from "./GetRandomQuote";

const Index = () => {
  const onChange = (key: string) => {
    console.log(key);
  };

  const items: TabsProps["items"] = [
    {
      key: QUOTE_TABS.GET_ALL.key,
      label: QUOTE_TABS.GET_ALL.label,
      children: <GetAll />,
    },
    {
      key: QUOTE_TABS.GET_SINGLE_QUOTE.key,
      label: QUOTE_TABS.GET_SINGLE_QUOTE.label,
      children: <GetSingleQuote />,
    },
    {
      key: QUOTE_TABS.GET_RANDOM_QUOTE.key,
      label: QUOTE_TABS.GET_RANDOM_QUOTE.label,
      children: <GetRandomQuote />,
    },
  ];

  return <Tabs items={items} onChange={onChange} />;
};

export default Index;
