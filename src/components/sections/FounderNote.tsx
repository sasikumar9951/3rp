"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const FounderNote = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="founder-note" className="py-32 px-8">
      <motion.div 
        ref={ref}
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 100, filter: "blur(10px)" }}
        animate={isInView ? { 
          opacity: 1, 
          y: 0, 
          filter: "blur(0px)" 
        } : { 
          opacity: 0, 
          y: 100, 
          filter: "blur(10px)" 
        }}
        transition={{ 
          duration: 0.3, 
          ease: "easeOut",
          filter: { duration: 0.4, ease: "easeOut" }
        }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50, filter: "blur(5px)" }}
          animate={isInView ? { 
            opacity: 1, 
            y: 0, 
            filter: "blur(0px)" 
          } : { 
            opacity: 0, 
            y: 50, 
            filter: "blur(5px)" 
          }}
          transition={{ 
            duration: 0.25, 
            delay: 0.1,
            ease: "easeOut",
            filter: { duration: 0.3, ease: "easeOut" }
          }}
        >
          <motion.h3 
            className="text-2xl md:text-3xl lg:text-4xl font-normal leading-relaxed text-center"
            style={{ color: 'rgba(0, 0, 0, 0.6)' }}
          >
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.15, ease: "easeOut" }}
            >
              "We
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.2, ease: "easeOut" }}
            >
              harness
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.25, ease: "easeOut" }}
            >
              your
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.3, ease: "easeOut" }}
            >
              data
            </motion.span>
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.35, ease: "easeOut" }}
            >
              ,
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.4, ease: "easeOut" }}
            >
              understand
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.45, ease: "easeOut" }}
            >
              your
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.5, ease: "easeOut" }}
            >
              audience,
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.55, ease: "easeOut" }}
            >
              and
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.6, ease: "easeOut" }}
            >
              use
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.65, ease: "easeOut" }}
            >
              AI
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.7, ease: "easeOut" }}
            >
              to
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.75, ease: "easeOut" }}
            >
              help
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.8, ease: "easeOut" }}
            >
              your
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.85, ease: "easeOut" }}
            >
              brand
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.9, ease: "easeOut" }}
            >
              rise
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 0.95, ease: "easeOut" }}
            >
              above
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 1.0, ease: "easeOut" }}
            >
              the
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 1.05, ease: "easeOut" }}
            >
              noise.
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 1.1, ease: "easeOut" }}
            >
              The
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 1.15, ease: "easeOut" }}
            >
              best
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 1.2, ease: "easeOut" }}
            >
              part?
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 1.25, ease: "easeOut" }}
            >
              We
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 1.3, ease: "easeOut" }}
            >
              execute
            </motion.span>
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 1.35, ease: "easeOut" }}
            >
              ,
            </motion.span>{" "}
            <motion.span 
              className="inline-block"
              initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                filter: "blur(0px)" 
              } : { 
                opacity: 0, 
                y: 30, 
                filter: "blur(3px)" 
              }}
              transition={{ duration: 0.2, delay: 1.4, ease: "easeOut" }}
            >
              too."
            </motion.span>
          </motion.h3>
        </motion.div>

        <motion.div 
          className="flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 50, filter: "blur(5px)" }}
          animate={isInView ? { 
            opacity: 1, 
            y: 0, 
            filter: "blur(0px)" 
          } : { 
            opacity: 0, 
            y: 50, 
            filter: "blur(5px)" 
          }}
          transition={{ 
            duration: 0.25, 
            delay: 1.5,
            ease: "easeOut",
            filter: { duration: 0.3, ease: "easeOut" }
          }}
        >
          <motion.div 
            className="w-7 h-7 rounded-full overflow-hidden"
            initial={{ scale: 0, filter: "blur(3px)" }}
            animate={isInView ? { 
              scale: 1, 
              filter: "blur(0px)" 
            } : { 
              scale: 0, 
              filter: "blur(3px)" 
            }}
            transition={{ 
              duration: 0.2, 
              delay: 1.55, 
              ease: "easeOut",
              filter: { duration: 0.25, ease: "easeOut" }
            }}
          >
            <Image
              src="/founder-image.jpg"
              alt="Founder of TECHNETIUM"
              width={28}
              height={28}
              className="object-cover w-full h-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20, filter: "blur(3px)" }}
            animate={isInView ? { 
              opacity: 1, 
              x: 0, 
              filter: "blur(0px)" 
            } : { 
              opacity: 0, 
              x: -20, 
              filter: "blur(3px)" 
            }}
            transition={{ 
              duration: 0.2, 
              delay: 1.6, 
              ease: "easeOut",
              filter: { duration: 0.25, ease: "easeOut" }
            }}
          >
            <p className="text-lg font-normal text-secondary-navy">Founder of TECHNETIUM</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FounderNote; 