"use client";

import React from "react";
import { Drawer, Button, Typography, Divider, Empty } from "antd";
import { DeleteOutlined, PlusOutlined, MinusOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { closeCart } from "@/store/slices/uiSlice";
import {
  addToCart,
  decreaseQuantity,
  removeFromCart,
} from "@/store/slices/cartSlice";
import { useRouter } from "next/navigation";

const { Text, Title } = Typography;

export default function CartDrawer() {
  const dispatch = useDispatch();
  const router = useRouter();

  const { items, totalAmount } = useSelector((state: RootState) => state.cart);
  const isCartOpen = useSelector((state: RootState) => state.ui.isCartOpen);

  const handleCheckout = () => {
    dispatch(closeCart());
    router.push("/checkout");
  };

  return (
    <Drawer
      title={<span className="text-xl font-bold">Your Order</span>}
      placement="right"
      onClose={() => dispatch(closeCart())}
      open={isCartOpen}
      size={400}
      className="font-sans"
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full">
          <Empty description="Your cart is empty" />
          <Button
            type="primary"
            className="mt-4 bg-brand-primary"
            onClick={() => dispatch(closeCart())}
          >
            Explore Menu
          </Button>
        </div>
      ) : (
        <div className="flex flex-col h-full">
          {/* Scrollable Items List */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"
              >
                <div className="flex-1">
                  <Text className="font-semibold text-base block">
                    {item.name}
                  </Text>
                  <Text
                    type="secondary"
                    className="text-brand-primary font-bold"
                  >
                    Rs. {item.price * item.quantity}
                  </Text>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center bg-white border rounded-full px-1">
                    <Button
                      type="text"
                      size="small"
                      icon={<MinusOutlined />}
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                    />
                    <span className="w-6 text-center font-semibold">
                      {item.quantity}
                    </span>
                    <Button
                      type="text"
                      size="small"
                      icon={<PlusOutlined />}
                      onClick={() =>
                        dispatch(addToCart({ ...item, quantity: 1 }))
                      }
                    />
                  </div>
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => dispatch(removeFromCart(item.id))}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Footer */}
          <div className="pt-4 border-t mt-4 bg-white">
            <div className="flex justify-between items-center mb-4">
              <Title level={4} className="m-0">
                Subtotal
              </Title>
              <Title level={4} className="m-0 text-brand-primary">
                Rs. {totalAmount}
              </Title>
            </div>
            <Button
              type="primary"
              size="large"
              className="w-full bg-brand-primary hover:bg-brand-secondary border-none font-bold h-12 text-lg rounded-lg shadow-elegant"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </Button>
          </div>
        </div>
      )}
    </Drawer>
  );
}
