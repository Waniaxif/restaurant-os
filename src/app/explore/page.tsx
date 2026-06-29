"use client";

import React, { useState } from "react";
import { Typography, Segmented } from "antd";
import MenuCard from "@/components/MenuCard";
import { menuData } from "@/data/menu";

const { Title } = Typography;

const categories = ["All", "Deals", "Burgers", "Pizza", "Sides"];

export default function ExploreMenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // In a real app, your menuData would have a 'category' field.
  // For now, we simulate the filtering.
  const filteredMenu =
    activeCategory === "All"
      ? menuData
      : menuData.filter(
          (item) =>
            item.name.includes(activeCategory) ||
            item.description.includes(activeCategory),
        );

  return (
    <div className="py-8">
      <div className="text-center mb-10">
        <Title level={1} className="text-gray-800 m-0">
          Our Menu
        </Title>
        <p className="text-gray-500 mt-2 text-lg">
          Discover our delicious range of freshly prepared food.
        </p>
      </div>

      {/* Sticky Category Filter */}
      <div className="sticky top-[76px] z-40 bg-brand-background py-4 flex justify-center mb-8">
        <Segmented
          size="large"
          options={categories}
          value={activeCategory}
          onChange={(value) => setActiveCategory(value as string)}
          className="shadow-sm font-medium"
        />
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMenu.length > 0 ? (
          filteredMenu.map((item) => <MenuCard key={item.id} item={item} />)
        ) : (
          <div className="col-span-full text-center py-20 text-gray-400 text-lg">
            No items found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
