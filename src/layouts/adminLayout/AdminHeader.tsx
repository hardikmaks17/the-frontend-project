import { Button, Flex, Layout } from "antd";
import { Link } from "react-router-dom";

// Hooks
import { useAuth } from "@hooks/useAuth";

// Utils
import { AppRoutes } from "@utils/routes";

const AdminHeader = () => {
  const { handleLogout } = useAuth();

  return (
    <Layout.Header style={{ paddingInline: 16 }}>
      <Flex align="center" justify="space-between">
        <Flex gap="middle">
          <Link to={AppRoutes.DASHBOARD.path}>{AppRoutes.DASHBOARD.title}</Link>
          <Link to={AppRoutes.SETTINGS_PROFILE.path}>
            {AppRoutes.SETTINGS_PROFILE.title}
          </Link>
        </Flex>
        <Flex gap="middle">
          <Button variant="filled" color="red" onClick={handleLogout}>
            Logout
          </Button>
        </Flex>
      </Flex>
    </Layout.Header>
  );
};

export default AdminHeader;
