
import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import PricingCard from '../ui/non-shadcn/PricingCard';
import Badge from '../ui/non-shadcn/Badge';
import Button from '../ui/non-shadcn/Button';
import { IoIosPricetag } from 'react-icons/io';
import { HiHandRaised } from 'react-icons/hi2';
import { FaHandHoldingUsd } from 'react-icons/fa';

type ButtonVariant = 'primary' | 'secondary';

interface Plan {
  planName: string;
  price: string;
  pricePeriod: string;
  description: string;
  buttonText: string;
  buttonVariant?: ButtonVariant;
  benefits: string[];
  tag?: string;
}

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  
  // Refs for scroll-triggered animations
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const cardsRef = useRef(null);
  const footerRef = useRef(null);
  
  // InView hooks
  const isSectionInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-50px" });
  const isToggleInView = useInView(toggleRef, { once: true, margin: "-50px" });
  const isCardsInView = useInView(cardsRef, { once: true, margin: "-100px" });
  const isFooterInView = useInView(footerRef, { once: true, margin: "-50px" });

  const handleBillingChange = (cycle: 'monthly' | 'yearly') => {
    setBillingCycle(cycle);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const toggleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  // Card animation variants based on position
  const getCardVariants = (index: number) => {
    if (index === 0) {
      // Left card - come from left
      return {
        hidden: { opacity: 0, x: -100 },
        visible: { 
          opacity: 1, 
          x: 0,
          transition: { duration: 0.6 }
        }
      };
    } else if (index === 1) {
      // Center card - scale from center
      return {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { 
          opacity: 1, 
          scale: 1,
          transition: { duration: 0.6 }
        }
      };
    } else {
      // Right card - come from right
      return {
        hidden: { opacity: 0, x: 100 },
        visible: { 
          opacity: 1, 
          x: 0,
          transition: { duration: 0.6 }
        }
      };
    }
  };

  const footerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  // Pricing data for monthly and yearly (yearly has 30% off)
  const pricingData: Record<'monthly' | 'yearly', Plan[]> = {
    monthly: [
      {
        planName: 'Starter',
        price: '$800',
        pricePeriod: '/month',
        description: 'Ideal for businesses ready to explore AI and intelligent automation',
        buttonText: 'Get Started',
        buttonVariant: 'secondary',
        benefits: [
          'Basic AI Tools',
          'Limited Automation Features',
          'Real-Time Reporting',
          'Basic Chatbot Integration',
        ],
      },
      {
        planName: 'Pro',
        price: '$1700',
        pricePeriod: '/month',
        description: 'Built for companies that want to gain an edge with AI-powered automation',
        buttonText: 'Get Started',
        buttonVariant: 'primary',
        benefits: [
          'Advanced AI Tools',
          'Customizable Workflows',
          'AI-Powered Analytics',
          'Premium Chatbot Features',
          'Cross-Platform Integrations',
        ],
        tag: 'Popular',
      },
      {
        planName: 'Enterprise',
        price: '$4700',
        pricePeriod: '/month',
        description: 'For businesses aiming to harness AI and automation to lead their industry',
        buttonText: 'Get Started',
        buttonVariant: 'secondary',
        benefits: [
          'Fully Customized AI Solutions',
          'Unlimited Integrations',
          'Advanced Reporting & Insights',
          'Scalable AI Solutions',
          'Team Collaboration Features',
          'Priority Feature Access',
        ],
      },
    ],
    yearly: [
      {
        planName: 'Starter',
        price: '$560',
        pricePeriod: '/month',
        description: 'Ideal for businesses ready to explore AI and intelligent automation',
        buttonText: 'Get Started',
        buttonVariant: 'secondary',
        benefits: [
          'Basic AI Tools',
          'Limited Automation Features',
          'Real-Time Reporting',
          'Basic Chatbot Integration',
        ],
      },
      {
        planName: 'Pro',
        price: '$1190',
        pricePeriod: '/month',
        description: 'Built for companies that want to gain an edge with AI-powered automation',
        buttonText: 'Get Started',
        buttonVariant: 'primary',
        benefits: [
          'Advanced AI Tools',
          'Customizable Workflows',
          'AI-Powered Analytics',
          'Premium Chatbot Features',
          'Cross-Platform Integrations',
        ],
        tag: 'Popular',
      },
      {
        planName: 'Enterprise',
        price: '$3290',
        pricePeriod: '/month',
        description: 'For businesses aiming to harness AI and automation to lead their industry',
        buttonText: 'Get Started',
        buttonVariant: 'secondary',
        benefits: [
          'Fully Customized AI Solutions',
          'Unlimited Integrations',
          'Advanced Reporting & Insights',
          'Scalable AI Solutions',
          'Team Collaboration Features',
          'Priority Feature Access',
        ],
      },
    ],
  };

  return (
    <motion.section 
      ref={sectionRef}
      id="pricing" 
      className="px-8 py-16 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate={isSectionInView ? "visible" : "hidden"}
    >
      {/* Header Section */}
      <motion.div 
        ref={headerRef}
        className="text-center mb-8"
        variants={headerVariants}
        initial="hidden"
        animate={isHeaderInView ? "visible" : "hidden"}
      >
        {/* PRICING Badge */}
        <Badge
          icon={<IoIosPricetag className="w-5 h-5 text-secondary-navy" />}
          text="PRICING"
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full shadow-sm mb-4"
        />
        
        {/* Main Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-secondary-navy mb-2">
          Simple Price For All
        </h2>
        
        {/* Subtitle */}
        <p className="text-lg text-secondary-navy max-w-2xl mx-auto">
          Flexible pricing plans that fit your budget & scale with needs.
        </p>
      </motion.div>

      {/* Pricing Toggle */}
      <motion.div 
        ref={toggleRef}
        className="flex justify-center mb-12"
        variants={toggleVariants}
        initial="hidden"
        animate={isToggleInView ? "visible" : "hidden"}
      >
        <div className="inline-flex bg-gray-100 rounded-full p-1 shadow-sm">
          <button
            onClick={() => handleBillingChange('monthly')}
            className={`px-5 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
              billingCycle === 'monthly'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => handleBillingChange('yearly')}
            className={`px-5 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
              billingCycle === 'yearly'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Yearly
          </button>
          <div className="px-3 py-2 rounded-full bg-gray-100 text-secondary-navy text-sm font-semibold flex items-center">
            30% off
          </div>
        </div>
      </motion.div>

      {/* Pricing Cards */}
      <motion.div 
        ref={cardsRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        variants={containerVariants}
        initial="hidden"
        animate={isCardsInView ? "visible" : "hidden"}
      >
        {pricingData[billingCycle].map((plan, index) => (
          <motion.div
            key={plan.planName}
            variants={getCardVariants(index)}
            custom={index}
            initial="hidden"
            animate={isCardsInView ? "visible" : "hidden"}
            transition={{
              duration: 0.6,
              delay: isCardsInView ? index * 0.2 : 0
            }}
          >
            <PricingCard
              planName={plan.planName}
              price={plan.price}
              pricePeriod={plan.pricePeriod}
              description={plan.description}
              buttonText={plan.buttonText}
              buttonVariant={plan.buttonVariant}
              benefits={plan.benefits}
              tag={plan.tag}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Footer Message */}
      <motion.div 
        ref={footerRef}
        className="flex justify-center"
        variants={footerVariants}
        initial="hidden"
        animate={isFooterInView ? "visible" : "hidden"}
      >
        <Badge
          icon={<FaHandHoldingUsd className="w-7 h-7 text-secondary-navy" />}
          text="We donate 2% of your membership to pediatric wellbeing"
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full shadow-sm"
        />
      </motion.div>
    </motion.section>
  );
};

export default Pricing;
