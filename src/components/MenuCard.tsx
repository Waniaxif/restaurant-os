"use client";

import React from "react";
import { Card, Button, Typography, message } from "antd";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { addToCart, decreaseQuantity } from "@/store/slices/cartSlice";
import { openAuthModal } from "@/store/slices/uiSlice";

const { Title, Text } = Typography;

interface MenuCardProps {
  item: {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
  };
}

export default function MenuCard({ item }: MenuCardProps) {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated,
  );

  // Find this specific item in the cart
  const cartItem = useSelector((state: RootState) =>
    state.cart.items.find((i) => i.id === item.id),
  );
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      dispatch(openAuthModal());
    } else {
      dispatch(addToCart({ ...item, quantity: 1 }));
      if (quantity === 0) message.success(`${item.name} added to cart!`);
    }
  };

  const handleDecrease = () => {
    dispatch(decreaseQuantity(item.id));
  };

  return (
    <Card
      hoverable
      cover={
        <img
          alt={item.name}
          src={item.image}
          className="h-48 object-cover rounded-t-lg"
        />
      }
      className="shadow-elegant rounded-lg border-none overflow-hidden"
      bodyStyle={{ padding: "16px" }}
    >
      <Title level={4} className="mb-1">
        {item.name}
      </Title>
      <Text type="secondary" className="line-clamp-2 min-h-[44px]">
        {item.description}
      </Text>

      <div className="flex items-center justify-between mt-4">
        <span className="text-xl font-bold text-brand-primary">
          Rs. {item.price}
        </span>

        {/* Conditional Rendering: Button vs Counter */}
        {quantity > 0 ? (
          <div className="flex items-center gap-3 bg-gray-100 rounded-full px-2 py-1">
            <Button
              type="text"
              icon={<MinusOutlined />}
              onClick={handleDecrease}
              className="flex items-center justify-center rounded-full hover:bg-gray-200"
            />
            <span className="font-bold text-gray-800 w-4 text-center">
              {quantity}
            </span>
            <Button
              type="text"
              icon={<PlusOutlined />}
              onClick={handleAddToCart}
              className="flex items-center justify-center rounded-full hover:bg-gray-200 text-brand-primary"
            />
          </div>
        ) : (
          <Button
            type="primary"
            onClick={handleAddToCart}
            className="bg-brand-primary hover:bg-brand-secondary border-none rounded-md"
          >
            Add to Cart
          </Button>
        )}
      </div>
    </Card>
  );
}
