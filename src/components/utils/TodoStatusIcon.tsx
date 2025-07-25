import { Button } from "antd";

// Assets
import { CheckOutlined, CloseOutlined } from "@ant-design/icons";

interface ITodoStatusIcon {
  status: boolean;
}

const TodoStatusIcon = (props: ITodoStatusIcon) => {
  const { status } = props;
  return status ? (
    <Button
      variant="solid"
      size="small"
      color="green"
      shape="circle"
      icon={<CheckOutlined />}
    />
  ) : (
    <Button
      variant="solid"
      size="small"
      color="red"
      shape="circle"
      icon={<CloseOutlined />}
    />
  );
};

export default TodoStatusIcon;
