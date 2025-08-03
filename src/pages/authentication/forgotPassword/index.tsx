import React, { useState } from "react";
import { Form, Input, Button, Typography, Card, Alert } from "antd";
import { MailOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

// Assets
import "@assets/scss/auth.scss";
import { AppRoutes } from "@utils/routes";

const { Title } = Typography;

interface ForgotPasswordFormValues {
  email: string;
}

interface ForgotPasswordPageProps {
  onBackToLoginClick?: () => void;
}

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({
  onBackToLoginClick,
}) => {
  const [form] = Form.useForm<ForgotPasswordFormValues>();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values: ForgotPasswordFormValues) => {
    setIsLoading(true);
    console.log("Forgot password form submitted:", values);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsSubmitted(true);
      // Handle forgot password logic here
    } catch (error) {
      console.error("Forgot password error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Forgot password form validation failed:", errorInfo);
  };

  const handleBackToLoginClick = () => {
    navigate(AppRoutes.LOGIN.path);
    if (onBackToLoginClick) {
      onBackToLoginClick();
    }
  };

  const handleSendAnotherEmail = () => {
    setIsSubmitted(false);
    form.resetFields();
  };

  if (isSubmitted) {
    return (
      <div className="ForgotPasswordPage">
        <div className="FormContainer">
          <Card className="ForgotPasswordCard">
            <div className="ForgotPasswordHeader">
              <Title level={2} className="ForgotPasswordTitle">
                Check Your Email
              </Title>
              <p className="ForgotPasswordSubtitle">
                We've sent a password reset link to your email address
              </p>
            </div>

            <Alert
              message="Email Sent Successfully"
              description="If an account with that email exists, we've sent you a password reset link. Please check your inbox and spam folder."
              type="success"
              showIcon
              className="SuccessAlert"
            />

            <div className="ActionButtons">
              <Button
                type="default"
                className="SendAnotherButton"
                onClick={handleSendAnotherEmail}
                block
              >
                Send Another Email
              </Button>

              <Button
                type="link"
                icon={<ArrowLeftOutlined />}
                className="BackToLoginButton"
                onClick={handleBackToLoginClick}
              >
                Back to Login
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="ForgotPasswordPage">
      <div className="FormContainer">
        <Card className="ForgotPasswordCard">
          <div className="ForgotPasswordHeader">
            <Title level={2} className="ForgotPasswordTitle">
              Forgot Password?
            </Title>
            <p className="ForgotPasswordSubtitle">
              Enter your email address and we'll send you a link to reset your
              password
            </p>
          </div>

          <Form
            form={form}
            name="forgotPasswordForm"
            className="ForgotPasswordForm"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="email"
              label="Email Address"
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

            <Form.Item className="ResetButtonContainer">
              <Button
                type="primary"
                htmlType="submit"
                className="ResetButton"
                loading={isLoading}
                block
              >
                {isLoading ? "Sending..." : "Send Reset Link"}
              </Button>
            </Form.Item>

            <div className="BackToLoginContainer">
              <Button
                type="link"
                size="small"
                icon={<ArrowLeftOutlined />}
                className="BackToLoginButton"
                onClick={handleBackToLoginClick}
              >
                Back to Login
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
