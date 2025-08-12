import { Flex, Layout } from "antd";
import { Link } from "react-router-dom";

// Utils
import { AppRoutes } from "@utils/routes";
import ProfileMenu from "@components/utils/ProfileMenu";

const AdminHeader = () => {
  return (
    <Layout.Header style={{ paddingInline: 16 }}>
      <Flex align="center" justify="space-between">
        <Flex gap="middle">
          <Link to={AppRoutes.DASHBOARD.path}>{AppRoutes.DASHBOARD.title}</Link>
          <Link to={AppRoutes.SETTINGS_PROFILE.path}>
            {AppRoutes.SETTINGS_PROFILE.title}
          </Link>
        </Flex>
        <Flex align="center" gap="middle">
          <ProfileMenu />
        </Flex>
      </Flex>
    </Layout.Header>
  );
};

export default AdminHeader;
