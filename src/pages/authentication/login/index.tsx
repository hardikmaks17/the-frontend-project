import React from "react";
import { Form, Input, Button, Typography, Card, message } from "antd";
import { LockOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";

// Types
import type { IAuthLogin, IAuthLoginResponse } from "types/api/auth";

// Hooks
import { useAuth } from "@hooks/useAuth";

// Apis
import { loginUser } from "@api/auth";

// Assets
import "@assets/scss/auth.scss";

// Utils
import { AppRoutes } from "@utils/routes";
import { Status } from "@utils/constants";
import messages from "@utils/messages";

// Redux
import { userDetails } from "@redux/features/profileSlice";

interface LoginPageProps {
  onSignupClick?: () => void;
  onForgotPasswordClick?: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onSignupClick }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { handleLogin } = useAuth();

  const [form] = Form.useForm<IAuthLogin>();
  const [messageApi, contextHolder] = message.useMessage();

  const onFinish = async (values: IAuthLogin) => {
    try {
      const response = await loginUser(values);
      if (response.status === Status.Success) {
        const data: IAuthLoginResponse = response.data;
        handleLogin(data.accessToken);
        dispatch(userDetails(data));
        messageApi.success(messages.api.success.logged(messages.labels.user));
      } else {
        messageApi.error(messages.api.failure.default);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        messageApi.error(error.response?.data?.message);
      } else {
        messageApi.error(messages.api.failure.default);
      }
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Login form validation failed:", errorInfo);
  };

  const handleSignupClick = () => {
    navigate(AppRoutes.REGISTER.path);
    if (onSignupClick) {
      onSignupClick();
    }
  };

  return (
    <div className="LoginPage">
      {contextHolder}
      <div className="FormContainer">
        <Card className="LoginCard">
          <div className="LoginHeader">
            <Typography.Title level={2} className="LoginTitle">
              Welcome Back
            </Typography.Title>
            <p className="LoginSubtitle">Please sign in to your account</p>
          </div>
          <Form
            form={form}
            name="loginForm"
            className="LoginForm"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="username"
              label="Username"
              rules={[
                {
                  required: true,
                  message: "Please input your username!",
                },
                {
                  min: 3,
                  message: "Username must be at least 3 characters long!",
                },
              ]}
            >
              <Input
                prefix="@"
                placeholder="Enter your username"
                className="UsernameInput"
                autoComplete="username"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[
                {
                  required: true,
                  message: "Please input your password!",
                },
                {
                  min: 6,
                  message: "Password must be at least 6 characters long!",
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </Form.Item>
            <Form.Item className="LoginButtonContainer">
              <Button
                type="primary"
                htmlType="submit"
                className="LoginButton"
                block
              >
                Log In
              </Button>
            </Form.Item>
            <div className="SignupContainer">
              <span className="SignupText">Don't have an account? </span>
              <Button
                type="link"
                variant="text"
                size="small"
                className="SignupButton"
                onClick={handleSignupClick}
              >
                Sign Up
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
