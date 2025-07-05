import { theme, Layout, Breadcrumb, Divider } from "antd";
import { Outlet } from "react-router-dom";

// Types
import type { ReactNode } from "react";

// Components
import AdminHeader from "./AdminHeader";
import AdminFooter from "./AdminFooter";
import AdminSider from "./AdminSider";

interface IAdminLayout {
  children?: ReactNode;
}

const AdminLayout = (props: IAdminLayout) => {
  const { children } = props;
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <AdminSider />
      <Layout>
        <AdminHeader />
        <Layout.Content style={{ margin: "0 16px 16px" }}>
          <Breadcrumb
            style={{ margin: "16px 0" }}
            items={[{ title: "Settings" }, { title: "Profile" }]}
          />
          <div
            style={{
              padding: 24,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {children || <Outlet />}
          </div>
        </Layout.Content>
        <Divider style={{ marginBlock: 0 }} />
        <AdminFooter />
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
