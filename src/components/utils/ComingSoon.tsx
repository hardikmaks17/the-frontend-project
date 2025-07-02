import { Typography } from "antd";

interface IComingSoon {
  page: string;
}

const ComingSoon = (props: IComingSoon) => {
  const { page } = props;
  return <Typography.Title level={4}>{page} | Coming Soon</Typography.Title>;
};

export default ComingSoon;
