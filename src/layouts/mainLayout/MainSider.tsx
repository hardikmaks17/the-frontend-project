import React, { useState } from "react";
import { Divider, Flex, Image, Layout, Menu } from "antd";
import { Link } from "react-router-dom";

// Types
import type { MenuProps } from "antd";

// Assets
import {
  DesktopOutlined,
  PieChartOutlined,
  TeamOutlined,
} from "@ant-design/icons";

// Utils
import { RoutePaths } from "@utils/routes";

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem("Option 1", "1", <PieChartOutlined />),
  getItem("Option 2", "2", <DesktopOutlined />),
  getItem("Option 3", "3", <TeamOutlined />, [
    getItem("Sub Option 1", "sub1"),
    getItem("Sub Option 2", "sub2"),
  ]),
];

const MainSider = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout.Sider
      collapsible
      collapsed={collapsed}
      onCollapse={(value) => setCollapsed(value)}
    >
      <Layout.Header style={{ padding: 0 }}>
        <Flex justify="center">
          <Link to={RoutePaths.INDEX}>
            <Image
              src={
                collapsed
                  ? "/assets/favicon/favicon.svg"
                  : "/assets/brand-kit/noBgWhite.png"
              }
              alt="logo"
              preview={false}
              style={{ padding: 4, borderRadius: 12 }}
              {...(collapsed && { width: 40, height: 40 })}
            />
          </Link>
        </Flex>
      </Layout.Header>
      <Divider style={{ backgroundColor: "white", marginBlock: "0 8px" }} />
      <Menu
        theme="dark"
        defaultSelectedKeys={["1"]}
        mode="inline"
        items={items}
      />
    </Layout.Sider>
  );
};

export default MainSider;
