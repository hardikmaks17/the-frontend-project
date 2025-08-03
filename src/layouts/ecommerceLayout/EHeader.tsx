import { RoutePaths } from "@utils/routes";
import { Button, Flex, Image, Layout } from "antd";
import { useLocation, useNavigate } from "react-router-dom";

// Hooks
import { useAuth } from "@hooks/useAuth";

// Assets
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

const EHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { handleLogout } = useAuth();

  const isShopPage = location.pathname === RoutePaths.ECOMMERCE;

  const handleCartNavigation = () => {
    navigate(RoutePaths.ECOMMERCE_CART);
  };

  const handleBackButton = () => {
    navigate(-1);
  };

  return (
    <Layout.Header className="EHeader">
      <Flex justify="space-between" align="center">
        <Flex gap="middle" align="center">
          <Link to={RoutePaths.INDEX}>
            <Image
              src={"/assets/brand-kit/noBgBlack.png"}
              alt="logo"
              preview={false}
              style={{ padding: 4, borderRadius: 12, maxHeight: 40 }}
            />
          </Link>
          {!isShopPage && (
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              style={{ padding: 0 }}
              size="small"
              onClick={handleBackButton}
            >
              Back
            </Button>
          )}
        </Flex>
        <Flex gap="middle">
          <Button onClick={handleCartNavigation}>Cart</Button>
          <Button variant="filled" color="red" onClick={handleLogout}>
            Logout
          </Button>
        </Flex>
      </Flex>
    </Layout.Header>
  );
};

export default EHeader;
