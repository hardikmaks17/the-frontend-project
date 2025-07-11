import { Flex, Layout } from "antd";
import { Outlet } from "react-router-dom";

// Types
import type { ReactNode } from "react";

// Components
import EHeader from "./EHeader";
import ESider from "./ESider";
import EFooter from "./EFooter";

interface IAdminLayout {
  children?: ReactNode;
}

const EcommerceLayout = (props: IAdminLayout) => {
  const { children } = props;
  return (
    <Layout className="EcommerceLayout">
      <EHeader />
      <Layout>
        <ESider />
        <Layout.Content>
          <Flex className="EContent">{children || <Outlet />}</Flex>
        </Layout.Content>
      </Layout>
      <EFooter />
    </Layout>
  );
};

export default EcommerceLayout;
