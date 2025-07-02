import { Layout } from "antd";

const MainFooter = () => {
  return (
    <Layout.Footer style={{ textAlign: "center" }}>
      Frontend Project ©{new Date().getFullYear()} Created by hardikmaks17
    </Layout.Footer>
  );
};

export default MainFooter;
