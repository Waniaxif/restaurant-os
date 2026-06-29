"use client";

import React, { useState } from "react";
import { Input, Button, Badge, Drawer, Divider, Avatar } from "antd";
import {
  MenuOutlined,
  SearchOutlined,
  ShoppingCartOutlined,
  UserOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store"; // <-- Import RootState
import { closeAuthModal } from "@/store/slices/uiSlice";
import AuthModal from "./AuthModal"; // <-- Import AuthModal
import CartDrawer from "./CartDrawer";
import { openCart } from "@/store/slices/uiSlice";
import Footer from "./Footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const dispatch = useDispatch();

  const totalCartQuantity = useSelector(
    (state: RootState) => state.cart.totalQuantity,
  );
  const isAuthModalOpen = useSelector(
    (state: RootState) => state.ui.isAuthModalOpen,
  );
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated,
  );

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-brand-background">
      {/* 1. TOP NAVBAR */}
      <nav className="sticky top-0 z-50 flex items-center justify-between bg-brand-surface px-6 py-4 shadow-elegant">
        {/* Left: Hamburger & Logo */}
        <div className="flex items-center gap-4">
          <Button
            type="text"
            icon={<MenuOutlined className="text-xl" />}
            onClick={toggleSidebar}
          />
          <Link
            href="/"
            className="text-2xl font-extrabold text-brand-primary tracking-wide"
          >
            BRANDLOGO
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl mx-8">
          <Input
            size="large"
            placeholder="Search menu..."
            prefix={<SearchOutlined className="text-gray-400" />}
            className="rounded-full shadow-sm hover:border-brand-primary focus:border-brand-primary"
          />
        </div>

        {/* Right: Cart & Login */}
        <div className="flex items-center gap-6">
          <Badge count={totalCartQuantity} showZero color="#D32F2F">
            <Button
              type="text"
              icon={<ShoppingCartOutlined className="text-2xl" />}
              className="flex items-center justify-center"
              onClick={() => dispatch(openCart())}
            />
          </Badge>
          {/* Changed to Link for dedicated login page */}
          {!isAuthenticated ? (
            <Link href="/login">
              <Button
                type="primary"
                size="large"
                className="bg-brand-primary hover:bg-brand-secondary border-none font-semibold rounded-full px-6 shadow-md"
              >
                Login
              </Button>
            </Link>
          ) : (
            <Avatar className="bg-brand-primary" icon={<UserOutlined />} />
          )}
        </div>
      </nav>

      {/* 2. SIDEBAR (DRAWER) */}
      <Drawer
        title="Menu"
        placement="left"
        onClose={toggleSidebar}
        open={isSidebarOpen}
        className="font-sans"
      >
        {/* Guest / Logged Out View (Replace with conditional auth state later) */}
        <div className="flex items-center gap-3 mb-4">
          <Avatar size="large" icon={<UserOutlined />} />
          <div>
            <p className="font-semibold text-gray-800">Guest User</p>
            <p className="text-sm text-gray-500">Please login</p>
          </div>
        </div>

        <Divider />

        <div className="flex flex-col gap-2">
          <Link
            href="/explore"
            className="text-lg text-gray-700 hover:text-brand-primary font-medium py-2"
          >
            Explore Menu
          </Link>
          <Link
            href="/locator"
            className="text-lg text-gray-700 hover:text-brand-primary font-medium py-2"
          >
            Store Locator
          </Link>
        </div>

        <Divider />

        <div className="flex flex-col gap-2">
          <Link
            href="/privacy"
            className="text-md text-gray-600 hover:text-brand-primary py-1"
          >
            Privacy Policy
          </Link>
          <Link
            href="/about"
            className="text-md text-gray-600 hover:text-brand-primary py-1"
          >
            About Us
          </Link>
          <Link
            href="/blog"
            className="text-md text-gray-600 hover:text-brand-primary py-1"
          >
            Blog
          </Link>
        </div>
      </Drawer>

      {/* 3. AUTH MODAL */}
      {/* Controlled by Redux now */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => dispatch(closeAuthModal())}
      />

      <CartDrawer />

      <main className="max-w-7xl mx-auto p-6">{children}</main>
      <Footer />
    </div>
  );
}
