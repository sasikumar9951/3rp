"use client";
import React from "react";
import Link from "next/link";

interface ProductsPageCardProps {
  imageSrc: string;
  title: string;
  description: string;
  price: number;
  date: string;
  href?: string;
}

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

const ProductsPageCard: React.FC<ProductsPageCardProps> = ({
  imageSrc,
  title,
  description,
  price,
  date,
  href = "#",
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  return (
    <Link
      href={href}
      className="block md:w-3xl rounded-2xl shadow-lg overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 duration-200 md:grid grid-cols-2 bg-white"
      style={{ boxShadow: cardShadow }}
    >
      <div className="relative w-full h-52 md:h-64 lg:h-72 overflow-hidden rounded-2xl p-4">
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-cover object-center rounded-2xl"
          loading="lazy"
        />
      </div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-end">
          <span className="text-xs text-secondary-navy">{date}</span>
        </div>
        <h3 className="text-secondary-navy font-bold text-3xl leading-snug mt-2 font-nulshock">{title}</h3>
        <p className="text-secondary-navy text-base">{description}</p>
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <span className="text-2xl font-bold text-secondary-navy">{formatPrice(price)}</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductsPageCard;
