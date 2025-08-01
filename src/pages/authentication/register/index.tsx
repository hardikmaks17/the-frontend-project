import React from "react";
import { Form, Input, Button, Typography, Card } from "antd";
import { MailOutlined, LockOutlined, UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

// Assets
import "@assets/scss/auth.scss";

// Utils
import { AppRoutes } from "@utils/routes";

const { Title } = Typography;

interface SignupFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface SignupPageProps {
  onLoginClick?: () => void;
}

const SignupPage: React.FC<SignupPageProps> = ({ onLoginClick }) => {
  const [form] = Form.useForm<SignupFormValues>();
  const navigate = useNavigate();

  const onFinish = (values: SignupFormValues) => {
    console.log("Signup form submitted:", values);
    // Handle signup logic here
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Signup form validation failed:", errorInfo);
  };

  const handleLoginClick = () => {
    navigate(AppRoutes.LOGIN.path);
    if (onLoginClick) {
      onLoginClick();
    }
  };

  return (
    <div className="SignupPage">
      <div className="FormContainer">
        <Card className="SignupCard">
          <div className="SignupHeader">
            <Title level={2} className="SignupTitle">
              Create Account
            </Title>
            <p className="SignupSubtitle">Join us today and get started</p>
          </div>

          <Form
            form={form}
            name="signupForm"
            className="SignupForm"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="fullName"
              label="Full Name"
              rules={[
                {
                  required: true,
                  message: "Please input your full name!",
                },
                {
                  min: 2,
                  message: "Name must be at least 2 characters long!",
                },
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Enter your full name"
              />
            </Form.Item>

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
                  min: 8,
                  message: "Password must be at least 8 characters long!",
                },
                {
                  pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                  message:
                    "Password must contain at least one uppercase letter, one lowercase letter, and one number!",
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Create a strong password"
              />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label="Confirm Password"
              dependencies={["password"]}
              rules={[
                {
                  required: true,
                  message: "Please confirm your password!",
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Passwords do not match!"));
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Confirm your password"
              />
            </Form.Item>

            <Form.Item className="SignupButtonContainer">
              <Button
                type="primary"
                htmlType="submit"
                className="SignupButton"
                block
              >
                Create Account
              </Button>
            </Form.Item>

            <div className="LoginContainer">
              <span className="LoginText">Already have an account? </span>
              <Button
                type="link"
                variant="text"
                size="small"
                className="LoginLinkButton"
                onClick={handleLoginClick}
              >
                Log In
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default SignupPage;
