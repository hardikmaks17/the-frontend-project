import { Flex } from "antd";

// Assets
import "@assets/scss/ecommerce.scss";

// Components
import Shop from "./shop/index";

const Index = () => {
  return (
    <Flex vertical>
      <Shop />
    </Flex>
  );
};

export default Index;
