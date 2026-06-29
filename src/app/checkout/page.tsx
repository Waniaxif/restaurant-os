"use client";

import React from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Radio,
  Typography,
  Divider,
  message,
} from "antd";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { clearCart } from "@/store/slices/cartSlice";
import { useRouter } from "next/navigation";

const { Title, Text } = Typography;

interface CheckoutFormValues {
  name: string;
  phone: string;
  address: string;
  payment: "cod" | "card";
}

export default function CheckoutPage() {
  const { items, totalAmount } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const router = useRouter();

  const deliveryFee = 150;
  const grandTotal = totalAmount + (items.length > 0 ? deliveryFee : 0);

  const handlePlaceOrder = (values: CheckoutFormValues) => {
    message.success("Order placed successfully! Redirecting...");
    setTimeout(() => {
      dispatch(clearCart());
      router.push("/");
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <Title level={3}>Your cart is empty</Title>
        <Button
          type="primary"
          size="large"
          onClick={() => router.push("/")}
          className="bg-brand-primary mt-4"
        >
          Go back to Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <Title level={2} className="mb-8 text-gray-800">
        Checkout
      </Title>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Delivery & Payment Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card
            className="shadow-elegant border-none rounded-xl"
            title="Delivery Details"
          >
            <Form
              layout="vertical"
              onFinish={handlePlaceOrder}
              id="checkout-form"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                <Form.Item
                  name="name"
                  label="Full Name"
                  rules={[{ required: true }]}
                >
                  <Input
                    size="large"
                    placeholder="John Doe"
                    className="rounded-md"
                  />
                </Form.Item>
                <Form.Item
                  name="phone"
                  label="Phone Number"
                  rules={[{ required: true }]}
                >
                  <Input
                    size="large"
                    placeholder="+92 300 0000000"
                    className="rounded-md"
                  />
                </Form.Item>
              </div>
              <Form.Item
                name="address"
                label="Complete Delivery Address"
                rules={[{ required: true }]}
              >
                <Input.TextArea
                  rows={3}
                  placeholder="House #, Street, Area..."
                  className="rounded-md"
                />
              </Form.Item>
            </Form>
          </Card>

          <Card
            className="shadow-elegant border-none rounded-xl"
            title="Payment Method"
          >
            <Form.Item name="payment" initialValue="cod" className="m-0">
              <Radio.Group className="w-full flex flex-col gap-3">
                <Radio
                  value="cod"
                  className="border p-4 rounded-lg bg-gray-50 text-lg"
                >
                  Cash on Delivery (COD)
                </Radio>
                <Radio
                  value="card"
                  className="border p-4 rounded-lg bg-gray-50 text-lg"
                >
                  Pay with Credit/Debit Card
                </Radio>
              </Radio.Group>
            </Form.Item>
          </Card>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <Card className="shadow-elegant border-none rounded-xl sticky top-24">
            <Title level={4} className="mb-4">
              Order Summary
            </Title>

            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-gray-600"
                >
                  <span>
                    {item.quantity}x {item.name}
                  </span>
                  <span>Rs. {item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <Divider />

            <div className="space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>Rs. {totalAmount}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>Rs. {deliveryFee}</span>
              </div>
            </div>

            <Divider />

            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-bold">Total</span>
              <span className="text-2xl font-extrabold text-brand-primary">
                Rs. {grandTotal}
              </span>
            </div>

            <Button
              type="primary"
              htmlType="submit"
              form="checkout-form"
              size="large"
              className="w-full bg-brand-primary hover:bg-brand-secondary border-none font-bold h-14 text-lg rounded-lg shadow-md"
            >
              Place Order
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
