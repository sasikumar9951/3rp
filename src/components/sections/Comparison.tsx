import React, { useRef } from 'react';
import { motion, useInView, easeOut } from 'framer-motion';
import ComparisonCard from '@/components/ui/non-shadcn/ComparisonCard';
import Badge from '@/components/ui/non-shadcn/Badge';
import { FaArrowRightArrowLeft } from 'react-icons/fa6';

const comparisonData = {
  title: 'Precision vs Basic',
  subtitle: 'See how our AI outperforms competitors with speed.',
  cards: [
    {
      title: 'TECHNETIUM',
      points: [
        'Automated workflows',
        'Personalized AI-driven strategies',
        'Data-backed, real-time insights',
        'Scalable AI systems',
        'Trained chatbots',
        'Rapid, AI-generated content',
        'Real time data analysis',
      ],
      buttonText: 'Get Started',
      buttonHref: './#pricing',
    },
    {
      title: 'Others',
      points: [
        'Manual workflows',
        'Generic, one-size-fits-all solutions',
        'Decision-making based on guesswork',
        'Lacks scalability',
        'Standard chatbots',
        'Time-consuming content creation',
      ],
    },
  ],
};

const Comparison: React.FC = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef(null);
  
  const isSectionInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-50px" });
  const isCardsInView = useInView(cardsRef, { once: true, margin: "-100px" });

  const headerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: easeOut }
    }
  };

  const cardVariants = {
    hidden: (direction: 'left' | 'right') => ({
      opacity: 0,
      x: direction === 'left' ? -100 : 100,
    }),
    visible: {
      opacity: 1,
      x: 0,
      transition: { 
        duration: 0.8, 
        ease: easeOut,
        delay: 0.2
      }
    }
  };

  return (
    <motion.section
      ref={sectionRef}
      id="comparison"
      className="px-8 py-16 max-w-7xl mx-auto"
      initial="hidden"
      animate={isSectionInView ? "visible" : "hidden"}
    >
      {/* Header Section */}
      <motion.div 
        ref={headerRef}
        className="text-center mb-16"
        variants={headerVariants}
        initial="hidden"
        animate={isHeaderInView ? "visible" : "hidden"}
      >
        {/* Badge */}
        <motion.div 
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, delay: 0.1, ease: easeOut }}
        >
          <Badge
            icon={<FaArrowRightArrowLeft className="w-5 h-5 text-secondary-navy" />}
            text="COMPARISON"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 2 }}
          />
        </motion.div>

        {/* Heading */}
        <motion.h2 
          className="text-[2.2rem] md:text-5xl font-semibold text-center text-secondary-navy mb-4 font-nulshock"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
        >
          {comparisonData.title}
        </motion.h2>

        {/* Subtitle */}
        <motion.p 
          className="text-center text-secondary-navy max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.3, ease: easeOut }}
        >
          {comparisonData.subtitle}
        </motion.p>
      </motion.div>

      {/* Cards */}
      <motion.div 
        ref={cardsRef}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto"
        initial="hidden"
        animate={isCardsInView ? "visible" : "hidden"}
      >
        {comparisonData.cards.map((card, index) => (
          <motion.div
            key={index}
            custom={index === 0 ? 'left' : 'right'}
            variants={cardVariants}
            initial="hidden"
            animate={isCardsInView ? "visible" : "hidden"}
            transition={{
              duration: 0.8,
              delay: isCardsInView ? index * 0.2 : 0,
              ease: easeOut
            }}
          >
            <ComparisonCard
              title={card.title}
              points={card.points}
              buttonText={card.buttonText}
              buttonHref={card.buttonHref}
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Comparison;
