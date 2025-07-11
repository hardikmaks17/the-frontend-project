import { Flex } from "antd";

// Assets
import "@assets/scss/ecommerce.scss";

// Components
import ComingSoon from "@components/utils/ComingSoon";

const Index = () => {
  return (
    <Flex vertical>
      <ComingSoon page="E-commerce" />
    </Flex>
  );
};

export default Index;
