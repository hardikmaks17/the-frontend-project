import React from "react";
import { Form, Input, Button, Typography, Card } from "antd";
import { MailOutlined, LockOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

// Assets
import "@assets/scss/auth.scss";

// Utils
import { AppRoutes } from "@utils/routes";

const { Title } = Typography;

interface LoginFormValues {
  email: string;
  password: string;
}

interface LoginPageProps {
  onSignupClick?: () => void;
  onForgotPasswordClick?: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onSignupClick }) => {
  const [form] = Form.useForm<LoginFormValues>();
  const navigate = useNavigate();

  const onFinish = (values: LoginFormValues) => {
    console.log("Login form submitted:", values);
    // Handle login logic here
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
      <div className="FormContainer">
        <Card className="LoginCard">
          <div className="LoginHeader">
            <Title level={2} className="LoginTitle">
              Welcome Back
            </Title>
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
              name="email"
              label="Email"
              rules={[
                {
                  required: true,
                  message: "Please input your email address!",
                },
                {
                  type: "email",
                  message: "Please enter a valid email address!",
                },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="Enter your email address"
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
