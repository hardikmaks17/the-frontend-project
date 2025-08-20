import { useState } from "react";
import { Flex, Image, Layout, Menu } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";

// Types
import type { MenuProps } from "antd";

// Assets
import {
  DashboardOutlined,
  PlusCircleOutlined,
  UserOutlined,
} from "@ant-design/icons";

// Utils
import { AppRoutes } from "@utils/routes";

type MenuItem = Required<MenuProps>["items"][number];

const items: MenuItem[] = [
  {
    key: AppRoutes.QUOTES.path,
    label: AppRoutes.QUOTES.title,
    icon: <DashboardOutlined />,
  },
  {
    key: AppRoutes.TODOS.path,
    label: AppRoutes.TODOS.title,
    icon: <PlusCircleOutlined />,
  },
  {
    key: AppRoutes.USERS.path,
    label: AppRoutes.USERS.title,
    icon: <UserOutlined />,
  },
];

const AdminSider = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const onClick: MenuProps["onClick"] = (e) => {
    navigate(e.key);
  };

  const getSelectedKey = () => {
    const keys: string[] = [];
    keys.push(location.pathname);
    return keys;
  };

  return (
    <Layout.Sider
      collapsible
      collapsed={collapsed}
      onCollapse={(value) => setCollapsed(value)}
    >
      <Layout.Header style={{ padding: 0 }}>
        <Flex justify="center">
          <Link to={AppRoutes.INDEX.path}>
            <Image
              src={
                collapsed
                  ? "/assets/brand-kit/logo.svg"
                  : "/assets/brand-kit/noBgBlack.png"
              }
              alt="logo"
              preview={false}
              style={{ padding: 4, borderRadius: 12 }}
              {...(collapsed && { width: 40, height: 40 })}
            />
          </Link>
        </Flex>
      </Layout.Header>
      <Menu
        mode="inline"
        items={items}
        onClick={onClick}
        selectedKeys={getSelectedKey()}
      />
    </Layout.Sider>
  );
};

export default AdminSider;
