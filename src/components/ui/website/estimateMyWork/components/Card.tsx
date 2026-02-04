"use client";

import * as React from "react";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";
import { CheckCircle } from "lucide-react";

type CardItem = { id: string; title: string; image?: any };

type CardProps = {
  item: CardItem;
  selected?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
};

const Card: React.FC<CardProps> = ({ item, selected, onClick, children }) => {
  return (
    <div
      onClick={onClick}
      className={`group rounded-2xl bg-white/70 backdrop-blur-md ring-1 ring-black/5 hover:ring-2 hover:ring-[#2c8fc9] transition-all duration-200 overflow-hidden text-left shadow-sm hover:shadow-md hover:-translate-y-0.5 ${
        selected
          ? "ring-2 ring-[#2c8fc9] shadow-md scale-[1.01] bg-[#2c8fc9]/5"
          : ""
      }`}
    >
      <div className="relative aspect-4/3 w-full">
        {selected && (
          <div className="absolute right-3 top-3 z-10 text-[#2c8fc9]">
            <CheckCircle className="h-6 w-6" />
          </div>
        )}
        {item.image ? (
          <img
            src={getImageUrl(item.image)}
            alt={item.title}
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="w-full h-full bg-linear-to-br from-gray-200 to-gray-300" />
        )}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      <div className="px-4 py-4">
        <p className="text-center text-sm font-medium text-gray-800">
          {item.title}
        </p>
        {children}
      </div>
    </div>
  );
};

export default Card;
