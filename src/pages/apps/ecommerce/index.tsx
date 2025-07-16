import { Flex } from "antd";

// Assets
import "@assets/scss/ecommerce.scss";

// Components
import Shop from "./shop/index";

const Index = () => {
  return (
    <Flex vertical flex={1}>
      <Shop />
    </Flex>
  );
};

export default Index;
