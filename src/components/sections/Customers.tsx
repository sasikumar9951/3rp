import React, { useEffect, useRef, useState } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import { AiFillHeart } from "react-icons/ai";
import Badge from "@/components/ui/non-shadcn/Badge";
import { motion, useInView } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

interface Review {
  id: string;
  rating: number;
  comment: string;
  customerImage: string | null;
  customerName: string;
  profession: string;
  createdAt: string;
}

const cardShadow = "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

const mainQuote = {
  text: (
    <>
      Their <span className="text-gray-400">AI-driven</span> approach helped us reach the right audience and <span className="text-gray-400">grow faster</span> with smarter insights—streamlining our strategy, improving engagement, and <span className="text-gray-400">delivering results</span> we couldn't achieve before.
    </>
  ),
  imageSrc:
    "https://framerusercontent.com/images/LQKuaHoocBNNOUwcuUIayGZ8z8.png",
};

const stats = [
  { value: 100, label: "Projects Completed", suffix: "+" },
  { value: 95, label: "Client Satisfaction", suffix: "%" },
  { value: 10, label: "Years of Experience", suffix: "+" },
];

const renderStars = (rating: number) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} className="text-secondary-navy" />);
    } else {
      stars.push(<FaRegStar key={i} className="text-secondary-navy" />);
    }
  }
  return stars;
};

const AnimatedCounter = ({ value, suffix, isVisible }: { value: number; suffix?: string; isVisible: boolean }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<number | null>(null);
  const startTimestamp = useRef<number | null>(null);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }

    setCount(0);
    startTimestamp.current = null;

    const step = (timestamp: number) => {
      if (!startTimestamp.current) startTimestamp.current = timestamp;
      const progress = timestamp - startTimestamp.current;
      const duration = 1500; // animation duration in ms
      
      // Easing function for smooth acceleration and deceleration
      const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
      
      const progressRatio = Math.min(progress / duration, 1);
      const easedProgress = easeOutQuart(progressRatio);
      const currentCount = Math.floor(easedProgress * value);
      
      setCount(currentCount);
      
      if (progress < duration) {
        ref.current = requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    ref.current = requestAnimationFrame(step);

    return () => {
      if (ref.current) {
        cancelAnimationFrame(ref.current);
      }
    };
  }, [value, isVisible]);

  return (
    <motion.span 
      className="text-3xl font-bold text-secondary-navy"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {count}{suffix}
    </motion.span>
  );
};

const Customers = () => {
  const ref = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });
  
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [totalSlides, setTotalSlides] = useState(0);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/reviews');
        if (!response.ok) {
          throw new Error('Failed to fetch reviews');
        }
        const data = await response.json();
        setReviews(data.reviews || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch reviews');
        console.error('Error fetching reviews:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  useEffect(() => {
    if (!carouselApi) return;

    setTotalSlides(carouselApi.scrollSnapList().length);
    setCurrentSlide(carouselApi.selectedScrollSnap());

    carouselApi.on("select", () => {
      setCurrentSlide(carouselApi.selectedScrollSnap());
    });
  }, [carouselApi]);

  return (
    <section id="reviews" className="py-20 px-4 md:px-8 " ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex flex-col items-center mb-12"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Badge
            icon={<AiFillHeart className="w-5 h-5 text-secondary-navy" />}
            text="CUSTOMERS"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 2 }}
          />
          <motion.h2
            className="text-[2.2rem] md:text-5xl font-semibold text-secondary-navy mb-2 text-center mt-4 font-nulshock"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            className="text-base md:text-lg text-secondary-navy text-center max-w-xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
          >
            Join customers who trust AI to transform their business.
          </motion.p>
        </motion.div>

        {/* Main Quote and Image */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          <motion.div
            className="lg:w-1/2 bg-white flex flex-col justify-center items-center text-center rounded-[20px] p-4"
            style={{ boxShadow: cardShadow }}
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <p className="text-secondary-navy text-lg font-bold leading-relaxed mb-3">
              {mainQuote.text}
            </p>
            <div className="text-4xl text-secondary-navy font-bold text-center">
              "
            </div>
          </motion.div>
          <motion.div
            className="rounded-[16px] lg:w-1/2 p-4"
            style={{ boxShadow: cardShadow }}
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <div
              className="rounded-[16px] overflow-hidden"
            >
              <img
                src={mainQuote.imageSrc}
                alt="Client"
                className="w-full h-[250px] lg:h-[280px] object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Testimonials */}
        {loading ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {[1, 2, 3].map((index) => (
              <div
                key={index}
                className="bg-white rounded-[20px] p-6 animate-pulse"
                style={{ boxShadow: cardShadow }}
              >
                <div className="flex space-x-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <div key={star} className="w-4 h-4 bg-gray-200 rounded"></div>
                  ))}
                </div>
                <div className="space-y-2 mb-6">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                    <div className="h-2 bg-gray-200 rounded w-24"></div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        ) : error ? (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          >
            <p className="text-red-500 mb-4">Failed to load reviews</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-secondary-navy text-white rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Try Again
            </button>
          </motion.div>
        ) : reviews.length === 0 ? (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          >
            <p className="text-secondary-navy">No reviews available at the moment.</p>
          </motion.div>
        ) : reviews.length <= 3 ? (
          // Show all reviews if 3 or less - responsive grid
          <motion.div
            className="md:h-[275px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-4 pb-12"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
          >
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                className="bg-white rounded-[20px] p-4 md:p-6 flex flex-col mb-6"
                style={{ 
                  boxShadow: cardShadow,
                  minHeight: "220px" // Consistent with carousel cards
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.02, 
                  y: -5,
                  transition: { duration: 0.2 }
                }}
              >
                <div className="flex space-x-1 mb-3 md:mb-4">{renderStars(review.rating)}</div>
                <p className="text-secondary-navy mb-4 md:mb-6 text-xs md:text-sm leading-relaxed flex-grow overflow-hidden">
                  {review.comment.length > 120 ? `${review.comment.substring(0, 120)}...` : review.comment}
                </p>
                <div className="flex items-center space-x-3 md:space-x-4 mt-auto">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden flex-shrink-0">
                    {review.customerImage ? (
                      <img
                        src={review.customerImage}
                        alt={review.customerName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-400 text-sm md:text-lg font-bold">
                          {review.customerName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-secondary-navy text-xs md:text-sm truncate">{review.customerName}</p>
                    <p className="text-secondary-navy text-xs truncate">{review.profession}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          // Shadcn Carousel for more than 3 reviews
          <div className="relative mb-8">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
              setApi={setCarouselApi}
            >
              <CarouselContent className="-ml-2 md:-ml-4 mb-7">
                {reviews.map((review, index) => (
                  <CarouselItem key={review.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                    <motion.div
                      className="bg-white rounded-[20px] p-4 md:p-6 flex flex-col h-full"
                      style={{ 
                        boxShadow: cardShadow,
                        minHeight: "220px"
                      }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
                      whileHover={{ 
                        scale: 1.02, 
                        y: -5,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <div className="flex space-x-1 mb-3 md:mb-4">{renderStars(review.rating)}</div>
                      <p className="text-secondary-navy mb-4 md:mb-6 text-xs md:text-sm leading-relaxed flex-grow overflow-hidden">
                        {review.comment.length > 120 ? `${review.comment.substring(0, 120)}...` : review.comment}
                      </p>
                      <div className="flex items-center space-x-3 md:space-x-4 mt-auto">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden flex-shrink-0">
                          {review.customerImage ? (
                            <img
                              src={review.customerImage}
                              alt={review.customerName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                              <span className="text-gray-400 text-sm md:text-lg font-bold">
                                {review.customerName.charAt(0).toUpperCase()}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-secondary-navy text-xs md:text-sm truncate">{review.customerName}</p>
                          <p className="text-secondary-navy text-xs truncate">{review.profession}</p>
                        </div>
                      </div>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              
              {/* Custom styled navigation buttons */}
              <CarouselPrevious 
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-6 z-10 w-10 h-10 md:w-14 md:h-14 bg-white border-none hover:bg-gray-50 text-secondary-navy shadow-lg transition-all duration-200 hover:scale-110"
                style={{ boxShadow: cardShadow }}
              />
              <CarouselNext 
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-6 z-10 w-10 h-10 md:w-14 md:h-14 bg-white border-none hover:bg-gray-50 text-secondary-navy shadow-lg transition-all duration-200 hover:scale-110"
                style={{ boxShadow: cardShadow }}
              />
            </Carousel>

            {/* Dots indicator
            {totalSlides > 1 && (
              <div className="flex justify-center mt-6 md:mt-8 space-x-1.5 md:space-x-2">
                {Array.from({ length: totalSlides }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => carouselApi?.scrollTo(index)}
                    className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'bg-secondary-navy scale-125 shadow-lg'
                        : 'bg-gray-300 hover:bg-gray-400 hover:scale-110'
                    }`}
                  />
                ))}
              </div>
            )} */}
          </div>
        )}

        {/* Stats */}
        <motion.div
          ref={statsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          animate={statsInView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {stats.map(({ value, label, suffix }, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-[20px] p-6 text-center hover:scale-105 transition-transform duration-300"
              style={{ boxShadow: cardShadow }}
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.9 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: {
                    duration: 0.6,
                    ease: "easeOut",
                    delay: index * 0.1
                  }
                }
              }}
            >
              <div className="mb-2">
                <AnimatedCounter value={value} suffix={suffix} isVisible={statsInView} />
              </div>
              <motion.p 
                className="text-secondary-navy text-sm"
                initial={{ opacity: 0 }}
                animate={statsInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              >
                {label}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Customers;
