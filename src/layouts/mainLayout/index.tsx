import { theme, Layout, Breadcrumb, Divider } from "antd";
import { Outlet } from "react-router-dom";

// Types
import type { ReactNode } from "react";

// Components
import MainHeader from "./MainHeader";
import MainFooter from "./MainFooter";
import MainSider from "./MainSider";

interface MainLayoutProps {
  children?: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <MainSider />
      <Layout>
        <MainHeader />
        <Layout.Content style={{ margin: "0 16px 16px" }}>
          <Breadcrumb
            style={{ margin: "16px 0" }}
            items={[{ title: "Settings" }, { title: "Profile" }]}
          />
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {children || <Outlet />}
          </div>
        </Layout.Content>
        <Divider style={{ marginBlock: 0 }} />
        <MainFooter />
      </Layout>
    </Layout>
  );
};

export default MainLayout;
