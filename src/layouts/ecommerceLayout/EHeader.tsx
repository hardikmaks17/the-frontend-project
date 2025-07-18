import { RoutePaths } from "@utils/routes";
import { Button, Flex, Layout } from "antd";
import { useNavigate } from "react-router-dom";

// Assets
import { ArrowLeftOutlined } from "@ant-design/icons";

const EHeader = () => {
  const navigate = useNavigate();

  const handleCartNavigation = () => {
    navigate(RoutePaths.ECOMMERCE_CART);
  };

  const handleBackButton = () => {
    navigate(-1);
  };

  return (
    <Layout.Header className="EHeader">
      <Flex justify="space-between">
        <Flex align="center">
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            style={{ padding: 0 }}
            size="small"
            onClick={handleBackButton}
          >
            Back
          </Button>
        </Flex>
        <Flex>
          <Button onClick={handleCartNavigation}>Cart</Button>
        </Flex>
      </Flex>
    </Layout.Header>
  );
};

export default EHeader;
