"use client";

import React from "react";
import { Carousel, Typography } from "antd";
import MenuCard from "@/components/MenuCard";
import { menuData } from "@/data/menu";

const { Title } = Typography;

export default function HomePage() {
  return (
    <div className="space-y-12 pb-10">
      {/* 1. HERO CAROUSEL */}
      <section className="rounded-2xl overflow-hidden shadow-elegant">
        <Carousel autoplay effect="fade">
          <div className="relative h-[300px] md:h-[400px] bg-brand-secondary flex items-center justify-center">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-6 bg-black bg-opacity-20">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
                Midnight Deals!
              </h1>
              <p className="text-lg md:text-xl font-medium">
                Get flat 20% off on all fast food items.
              </p>
            </div>
          </div>
          <div className="relative h-[300px] md:h-[400px] bg-brand-primary flex items-center justify-center">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-6 bg-black bg-opacity-10">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
                New Arrivals
              </h1>
              <p className="text-lg md:text-xl font-medium">
                Try our exclusive spicy range today.
              </p>
            </div>
          </div>
        </Carousel>
      </section>

      {/* 2. EXPLORE MENU SECTION */}
      <section>
        <div className="mb-8 border-b pb-4">
          <Title level={2} className="text-gray-800 m-0">
            Explore Menu
          </Title>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {menuData.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
