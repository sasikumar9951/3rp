import React from 'react';
import Button from './Button';
import { FaFire } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi2';
import { HiCheck } from 'react-icons/hi';

const cardShadow = "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

interface PricingCardProps {
  planName: string;
  price: string;
  pricePeriod: string;
  description: string;
  buttonText: string;
  buttonVariant?: 'primary' | 'secondary';
  benefits: string[];
  tag?: string;
}

const PricingCard: React.FC<PricingCardProps> = ({
  planName,
  price,
  pricePeriod,
  description,
  buttonText,
  buttonVariant = 'secondary',
  benefits,
  tag,
}) => {
  return (
    <div 
      className="bg-white rounded-2xl p-6 flex flex-col gap-4 h-full border border-gray-100"
      style={{ boxShadow: cardShadow }}
    >
      {/* Header with Plan Name and Popular Tag */}
      <div className="flex items-center gap-2">
        <h3 className="text-xl font-semibold text-secondary-navy">{planName}</h3>
        {tag && (
          <div className="inline-flex items-center gap-1 px-2 py-1 bg-gray-900 text-white text-xs font-semibold rounded-full shadow-sm">
            <FaFire className="w-3 h-3" />
            {tag}
          </div>
        )}
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-secondary-navy">{price}</span>
        <span className="text-secondary-navy">{pricePeriod}</span>
      </div>

      {/* Description */}
      <p className="text-secondary-navy text-sm leading-relaxed">{description}</p>

      {/* Button */}
      <Button
        variant={buttonVariant}
        className="w-full"
        icon={<HiArrowRight className="w-4 h-4" />}
      >
        {buttonText}
      </Button>

      {/* Divider */}
      <div className="border-t border-dotted border-gray-200 my-2"></div>

      {/* Benefits List */}
      <ul className="space-y-3 flex-1">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-start gap-3">
            <HiCheck className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <span className="text-secondary-navy text-sm">{benefit}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PricingCard;
