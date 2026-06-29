"use client";

import React, { useState } from "react";
import { Modal, Input, Button, Form, message } from "antd";
import { MobileOutlined, LockOutlined } from "@ant-design/icons";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [step, setStep] = useState<1 | 2>(1); // Step 1: Phone, Step 2: OTP
  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSendOTP = (values: { phone: string }) => {
    setLoading(true);
    // Mock API call to send OTP (Replace with Firebase Auth later)
    setTimeout(() => {
      setPhoneNumber(values.phone);
      setStep(2);
      setLoading(false);
      message.success("OTP sent to " + values.phone);
    }, 1000);
  };

  const handleVerifyOTP = (values: { otp: string }) => {
    setLoading(true);
    // Mock API call to verify OTP
    setTimeout(() => {
      setLoading(false);
      message.success("Login Successful!");
      setStep(1); // Reset for future use
      onClose(); // Close modal on success
    }, 1500);
  };

  return (
    <Modal
      open={isOpen}
      onCancel={() => {
        setStep(1);
        onClose();
      }}
      footer={null}
      centered
      destroyOnHidden
      width={400}
      className="font-sans"
    >
      <div className="text-center mb-6 mt-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {step === 1 ? "Welcome Back" : "Verify Number"}
        </h2>
        <p className="text-gray-500 mt-1">
          {step === 1
            ? "Enter your phone number to continue"
            : `Enter the 6-digit code sent to ${phoneNumber}`}
        </p>
      </div>

      {step === 1 ? (
        <Form layout="vertical" onFinish={handleSendOTP}>
          <Form.Item
            name="phone"
            rules={[
              { required: true, message: "Please enter your phone number!" },
            ]}
          >
            <Input
              size="large"
              prefix={<MobileOutlined className="text-gray-400" />}
              placeholder="+92 300 0000000"
              className="rounded-lg py-2"
            />
          </Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            className="w-full bg-brand-primary hover:bg-brand-secondary rounded-lg font-semibold h-12 mt-2"
          >
            Send OTP
          </Button>
        </Form>
      ) : (
        <Form layout="vertical" onFinish={handleVerifyOTP}>
          <Form.Item
            name="otp"
            rules={[{ required: true, message: "Please enter the OTP!" }]}
          >
            <Input
              size="large"
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="123456"
              maxLength={6}
              className="rounded-lg py-2 tracking-widest text-center text-lg"
            />
          </Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            className="w-full bg-brand-primary hover:bg-brand-secondary rounded-lg font-semibold h-12 mt-2"
          >
            Verify & Login
          </Button>
          <div className="text-center mt-4">
            <Button
              type="link"
              onClick={() => setStep(1)}
              className="text-gray-500 hover:text-brand-primary"
            >
              Change Phone Number
            </Button>
          </div>
        </Form>
      )}
    </Modal>
  );
}
