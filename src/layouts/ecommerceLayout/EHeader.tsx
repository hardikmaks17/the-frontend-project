import { RoutePaths } from "@utils/routes";
import { Button, Flex, Image, Layout } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

// Assets
import { ArrowLeftOutlined } from "@ant-design/icons";

// Components
import ProfileMenu from "@components/utils/ProfileMenu";

const EHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();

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
        <Flex align="center" gap="middle">
          <Button onClick={handleCartNavigation}>Cart</Button>
          <ProfileMenu />
        </Flex>
      </Flex>
    </Layout.Header>
  );
};

export default EHeader;
