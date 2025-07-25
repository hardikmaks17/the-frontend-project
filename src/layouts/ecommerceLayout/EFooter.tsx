import { Layout, Typography } from "antd";

// Utils
import links from "@utils/links";

const EFooter = () => {
  return (
    <Layout.Footer className="EFooter">
      <Typography.Text type="secondary">
        Frontend Project ©{new Date().getFullYear()} Created by{" "}
        <Typography.Link href={links.author} target="_blank">
          @hardikmaks17
        </Typography.Link>
      </Typography.Text>
    </Layout.Footer>
  );
};

export default EFooter;
