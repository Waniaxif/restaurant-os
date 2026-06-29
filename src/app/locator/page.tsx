"use client";

import React from "react";
import { Card, Typography, Tag, Input, Button } from "antd";
import {
  EnvironmentOutlined,
  PhoneOutlined,
  ClockCircleOutlined,
  SearchOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

// Sample branch data
const storeLocations = [
  {
    id: 1,
    name: "Flagship Branch",
    address: "F-7 Markaz, Jinnah Super",
    phone: "051-111-222-333",
    hours: "11:00 AM - 2:00 AM",
    status: "Open Now",
  },
  {
    id: 2,
    name: "Business District Branch",
    address: "I-8 Markaz",
    phone: "051-444-555-666",
    hours: "10:00 AM - 1:00 AM",
    status: "Open Now",
  },
  {
    id: 3,
    name: "Highway Drive-Thru",
    address: "DHA Phase 2, Main Boulevard",
    phone: "051-777-888-999",
    hours: "24 Hours",
    status: "Always Open",
  },
];

export default function StoreLocatorPage() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="text-center mb-10">
        <Title level={1} className="text-gray-800 m-0">
          Find a Store
        </Title>
        <p className="text-gray-500 mt-2 text-lg">
          Locate your nearest branch for dine-in or takeaway.
        </p>
      </div>

      {/* Search Bar for Locations */}
      <div className="flex gap-4 mb-8">
        <Input
          size="large"
          placeholder="Search by city, area, or zip code..."
          prefix={<SearchOutlined className="text-gray-400" />}
          className="rounded-lg shadow-sm"
        />
        <Button
          type="primary"
          size="large"
          className="bg-brand-primary rounded-lg px-8"
        >
          Search
        </Button>
      </div>

      {/* Store List */}
      <div className="space-y-6">
        {storeLocations.map((store) => (
          <Card
            key={store.id}
            className="shadow-elegant border-none rounded-xl overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <Title level={4} className="m-0">
                    {store.name}
                  </Title>
                  <Tag color="green" className="rounded-full px-3">
                    {store.status}
                  </Tag>
                </div>

                <div className="flex flex-col space-y-1 mt-2">
                  <Text className="text-gray-600 flex items-center gap-2">
                    <EnvironmentOutlined className="text-brand-primary" />{" "}
                    {store.address}
                  </Text>
                  <Text className="text-gray-600 flex items-center gap-2">
                    <PhoneOutlined className="text-brand-primary" />{" "}
                    {store.phone}
                  </Text>
                  <Text className="text-gray-600 flex items-center gap-2">
                    <ClockCircleOutlined className="text-brand-primary" />{" "}
                    {store.hours}
                  </Text>
                </div>
              </div>

              <div>
                <Button
                  type="default"
                  size="large"
                  className="rounded-lg border-gray-300 font-medium hover:text-brand-primary hover:border-brand-primary w-full md:w-auto"
                >
                  Get Directions
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
