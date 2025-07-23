import { Flex, Layout } from "antd";
import { Link } from "react-router-dom";

// Utils
import { AppRoutes } from "@utils/routes";

const AdminHeader = () => {
  return (
    <Layout.Header style={{ paddingInline: 16 }}>
      <Flex gap="middle">
        <Link to={AppRoutes.DASHBOARD.path}>{AppRoutes.DASHBOARD.title}</Link>
        <Link to={AppRoutes.SETTINGS_PROFILE.path}>
          {AppRoutes.SETTINGS_PROFILE.title}
        </Link>
      </Flex>
    </Layout.Header>
  );
};

export default AdminHeader;
