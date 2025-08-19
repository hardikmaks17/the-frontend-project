import { Avatar, Button, Popover, Space, Typography } from "antd";

// Hooks
import { useAppSelector, useAuth } from "@hooks/index";

// Assets
import { UserOutlined } from "@ant-design/icons";

const ProfileMenu = () => {
  const { handleLogout } = useAuth();
  const profile = useAppSelector((state) => state.profile);
  const avatarUrl = profile.image;

  const popoverContent = (
    <Space direction="vertical" style={{ minWidth: 120 }}>
      <Typography.Text strong>{profile.firstName}</Typography.Text>
      <Button variant="filled" color="red" block onClick={handleLogout}>
        Logout
      </Button>
    </Space>
  );

  return (
    <Popover content={popoverContent} trigger="click" placement="bottomRight">
      <Avatar
        src={avatarUrl !== "" ? avatarUrl : null}
        icon={!avatarUrl && <UserOutlined />}
        style={{ cursor: "pointer" }}
        size={40}
      />
    </Popover>
  );
};

export default ProfileMenu;
