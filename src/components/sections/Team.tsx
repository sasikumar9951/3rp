"use client"
import React, { useRef, useState, useEffect } from 'react';
import TeamCard from '../ui/non-shadcn/TeamCard';
import Badge from '../ui/non-shadcn/Badge';
import { IoIosPeople } from 'react-icons/io';
import { motion, useInView } from 'framer-motion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Team as TeamType } from '@/types/team';

const Team: React.FC = () => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [totalSlides, setTotalSlides] = useState(0);
  const [teamMembers, setTeamMembers] = useState<TeamType[]>([]);
  const [loading, setLoading] = useState(true);

  // Animation refs
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-100px' });

  // Add a single ref and inView for the carousel container
  const carouselRef = useRef(null);
  const carouselInView = useInView(carouselRef, { once: true, margin: '-100px' });

  // Fetch team members from API
  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/teams');
        if (!response.ok) {
          throw new Error('Failed to fetch team members');
        }
        const data = await response.json();
        setTeamMembers(data.teams || []);
      } catch (error) {
        console.error('Error fetching team members:', error);
        setTeamMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  useEffect(() => {
    if (!carouselApi) return;

    setTotalSlides(carouselApi.scrollSnapList().length);
    setCurrentSlide(carouselApi.selectedScrollSnap());

    carouselApi.on("select", () => {
      setCurrentSlide(carouselApi.selectedScrollSnap());
    });
  }, [carouselApi]);

  // Animation variants
  const headingVariants = {
    hidden: { opacity: 0, x: -80 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 80 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section className="py-16 " id="team">
      <div className="container mx-auto px-4 max-w-7xl flex flex-col items-center gap-4">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          variants={headingVariants}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          className="text-center max-w-3xl"
        >
          <Badge
            icon={<IoIosPeople className="w-5 h-5 text-secondary-navy" />}
            text="TEAM"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 4 }}
          />
          <h2 className="text-[2.2rem] md:text-5xl font-semibold text-secondary-navy mb-2 mt-4 font-nulshock">Team Behind Success</h2>
          <p className="text-secondary-navy text-base">
            Meet the experts behind our AI—driven to deliver smart solutions.
          </p>
        </motion.div>

        {/* Shadcn Carousel Team Cards */}
        <div ref={carouselRef} className="mt-12 w-full max-w-6xl relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
            setApi={setCarouselApi}
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {loading ? (
                // Loading skeleton
                Array.from({ length: 3 }).map((_, idx) => (
                  <CarouselItem key={`loading-${idx}`} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="bg-white rounded-lg shadow-lg p-6 animate-pulse">
                      <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded mb-4"></div>
                      <div className="flex justify-center space-x-2">
                        <div className="w-8 h-8 bg-gray-200 rounded"></div>
                        <div className="w-8 h-8 bg-gray-200 rounded"></div>
                        <div className="w-8 h-8 bg-gray-200 rounded"></div>
                      </div>
                    </div>
                  </CarouselItem>
                ))
              ) : teamMembers.length > 0 ? (
                teamMembers.map((member, idx) => (
                  <CarouselItem key={member.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                    <motion.div
                      variants={cardVariants}
                      initial="hidden"
                      animate={carouselInView ? 'visible' : 'hidden'}
                      style={{ height: '100%' }}
                    >
                      <TeamCard
                        name={member.name}
                        role={member.role}
                        images={member.image}
                        twitterUrl={member.twitter || undefined}
                        instagramUrl={member.instagram || undefined}
                        linkedinUrl={member.linkedin || undefined}
                      />
                    </motion.div>
                  </CarouselItem>
                ))
              ) : (
                // No data state
                <CarouselItem className="pl-2 md:pl-4 w-full">
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No team members found.</p>
                  </div>
                </CarouselItem>
              )}
            </CarouselContent>
            
            {/* Custom styled navigation buttons */}
            {!loading && teamMembers.length > 1 && (
              <>
                <CarouselPrevious 
                  className="absolute -left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#ededed] border-none hover:bg-gray-200 text-secondary-navy shadow-[0_4px_24px_rgba(0,0,0,0.12)] transition-colors"
                />
                <CarouselNext 
                  className="absolute -right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#ededed] border-none hover:bg-gray-200 text-secondary-navy shadow-[0_4px_24px_rgba(0,0,0,0.12)] transition-colors"
                />
              </>
            )}
          </Carousel>

          {/* Dots indicator */}
          {!loading && teamMembers.length > 0 && totalSlides > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => carouselApi?.scrollTo(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-secondary-navy scale-125 shadow-lg'
                      : 'bg-gray-300 hover:bg-gray-400 hover:scale-110'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Team;
