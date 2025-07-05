import { Layout, Typography } from "antd";

// Utils
import links from "@utils/links";

const AdminFooter = () => {
  return (
    <Layout.Footer
      style={{
        textAlign: "center",
        padding: 0,
        minHeight: 48,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography.Text type="secondary">
        Frontend Project ©{new Date().getFullYear()} Created by{" "}
        <Typography.Link href={links.author} target="_blank">
          @hardikmaks17
        </Typography.Link>
      </Typography.Text>
    </Layout.Footer>
  );
};

export default AdminFooter;
