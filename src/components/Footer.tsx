"use client";

import React from "react";
import { Typography, Divider } from "antd";
import {
  FacebookFilled,
  InstagramOutlined,
  TwitterOutlined,
} from "@ant-design/icons";
import Link from "next/link";

const { Title, Text } = Typography;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t mt-16 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="md:col-span-1">
            <Title level={3} className="text-brand-primary m-0 tracking-wide">
              BRANDLOGO
            </Title>
            <p className="text-gray-500 mt-4 leading-relaxed">
              Serving the best taste with the highest quality ingredients. Order
              online and get it delivered hot and fresh.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <Title level={5}>Quick Links</Title>
            <ul className="space-y-2 mt-4 flex flex-col">
              <Link
                href="/explore"
                className="text-gray-500 hover:text-brand-primary transition-colors"
              >
                Explore Menu
              </Link>
              <Link
                href="/locator"
                className="text-gray-500 hover:text-brand-primary transition-colors"
              >
                Store Locator
              </Link>
              <Link
                href="/track-order"
                className="text-gray-500 hover:text-brand-primary transition-colors"
              >
                Track Order
              </Link>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <Title level={5}>Legal</Title>
            <ul className="space-y-2 mt-4 flex flex-col">
              <Link
                href="/privacy"
                className="text-gray-500 hover:text-brand-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-500 hover:text-brand-primary transition-colors"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/refund"
                className="text-gray-500 hover:text-brand-primary transition-colors"
              >
                Refund Policy
              </Link>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <Title level={5}>Contact Us</Title>
            <div className="mt-4 text-gray-500 space-y-1">
              <p>Email: support@brand.com</p>
              <p>Phone: 111-222-333</p>
            </div>
            <div className="flex gap-4 mt-6 text-2xl text-gray-400">
              <Link
                href="#"
                className="hover:text-brand-primary transition-colors"
              >
                <FacebookFilled />
              </Link>
              <Link
                href="#"
                className="hover:text-brand-primary transition-colors"
              >
                <InstagramOutlined />
              </Link>
              <Link
                href="#"
                className="hover:text-brand-primary transition-colors"
              >
                <TwitterOutlined />
              </Link>
            </div>
          </div>
        </div>

        <Divider className="my-8" />

        <div className="text-center text-gray-400 text-sm">
          <Text type="secondary">
            © {currentYear} BrandName. All rights reserved.
          </Text>
        </div>
      </div>
    </footer>
  );
}
