"use client";

import React from "react";
import { Card, Input, Button, Form } from "antd";
import { MobileOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { login } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogin = () => {
    // Mock login success
    dispatch(login());
    router.push("/");
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <Card className="w-full max-w-md shadow-elegant rounded-xl border-none">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Login</h1>
          <p className="text-gray-500 mt-2">
            Enter your details to access your account.
          </p>
        </div>

        <Form layout="vertical" onFinish={handleLogin}>
          <Form.Item
            name="phone"
            rules={[{ required: true, message: "Required!" }]}
          >
            <Input
              size="large"
              prefix={<MobileOutlined />}
              placeholder="+92 300 0000000"
            />
          </Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            className="w-full bg-brand-primary mt-4"
          >
            Login Now
          </Button>
        </Form>
      </Card>
    </div>
  );
}
