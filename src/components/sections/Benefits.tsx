"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import BenefitCard from "@/components/ui/non-shadcn/BenefitCard";
import { FaStar, FaChartLine, FaRocket, FaUsers, FaExpandArrowsAlt, FaUser, FaDollarSign, FaEye, FaDatabase } from "react-icons/fa";
import Badge from "@/components/ui/non-shadcn/Badge";
import { ChartColumn } from "../ui/non-shadcn/icons/chartColumn";
import { Rocket } from "../ui/non-shadcn/icons/rocket";
import { Clock8 } from "../ui/non-shadcn/icons/Clock8";
import { ChartLine } from "../ui/non-shadcn/icons/ChartLine";

const benefits = [
	{
		icon: <FaExpandArrowsAlt className="w-5 h-5 text-secondary-navy" />,
		text: "Scalable Solutions",
	},
	{
		icon: <FaUser className="w-5 h-5 text-secondary-navy" />,
		text: "Personalized Experiences",
	},
	{
		icon: <FaDollarSign className="w-5 h-5 text-secondary-navy" />,
		text: "Cost Effective",
	},
	{
		icon: <FaEye className="w-5 h-5 text-secondary-navy" />,
		text: "Real-Time Insights",
	},
	{
		icon: <FaDatabase className="w-5 h-5 text-secondary-navy" />,
		text: "Data-Driven Decisions",
	},
];

// Card component
const Benefits = () => {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, margin: "-100px" });

	return (
		<section id="benefits" className="py-24 px-4 md:px-8">
			<motion.div
				ref={ref}
				className="max-w-5xl mx-auto"
				initial={{ opacity: 0, y: 80, filter: "blur(10px)" }}
				animate={
					isInView
						? { opacity: 1, y: 0, filter: "blur(0px)" }
						: { opacity: 0, y: 80, filter: "blur(10px)" }
				}
				transition={{
					duration: 0.5,
					ease: "easeOut",
					filter: { duration: 0.5, ease: "easeOut" },
				}}
			>
				{/* Header Section */}
				<motion.div
					className="text-center mb-12"
					initial={{ opacity: 0, y: 40, filter: "blur(5px)" }}
					animate={
						isInView
							? { opacity: 1, y: 0, filter: "blur(0px)" }
							: { opacity: 0, y: 40, filter: "blur(5px)" }
					}
					transition={{
						duration: 0.4,
						delay: 0.1,
						ease: "easeOut",
						filter: { duration: 0.4, ease: "easeOut" },
					}}
				>
					{/* Badge */}
					<motion.div
						className="mb-4"
						initial={{ scale: 0, opacity: 0 }}
						animate={
							isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }
						}
						transition={{ duration: 0.3, delay: 0.2, ease: "easeOut" }}
					>
						<Badge icon={<FaStar className="w-4 h-4 text-secondary-navy" />} text="BENEFITS" className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow-[0_1px_4px_0_rgba(0,0,0,0.04)]" style={{marginBottom: 0}} />
					</motion.div>

					{/* Title */}
					<motion.h2
						className="text-[2.2rem] md:text-5xl text-secondary-navy mb-2 font-nulshock"
						initial={{ opacity: 0, y: 20 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
						transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
					>
						Why Choose Us
					</motion.h2>

					{/* Subtitle */}
					<motion.p
						className="text-base md:text-lg text-secondary-navy text-center max-w-xl mx-auto"
						initial={{ opacity: 0, y: 15 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
						transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
					>
						Partner with an AI agency delivering smart solutions.
					</motion.p>
				</motion.div>

				{/* Main Benefits Cards */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 md:h-70">
					{/* Card 1: Real-Time Analytics */}
					<BenefitCard
						icon={<ChartColumn className="w-8 h-8 text-secondary-navy" />}
						title="Real-Time Analytics"
						description="Stay ahead with accurate, real-time performance tracking"
						initial={{ opacity: 0, y: 40, scale: 0.97 }}
						animate={
							isInView
								? { opacity: 1, y: 0, scale: 1 }
								: { opacity: 0, y: 40, scale: 0.97 }
						}
						transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
						whileHover={{ scale: 1.01, y: -2 }}
						whileTap={{ scale: 0.98 }}
						className=""
					/>

					{/* Card 2: AI-Driven Growth */}
					<BenefitCard
						icon={<Rocket className="w-8 h-8 text-secondary-navy" />}
						title="AI-Driven Growth"
						description="Make smarter moves with accurate, real-time business insights"
						initial={{ opacity: 0, y: 40, scale: 0.97 }}
						animate={
							isInView
								? { opacity: 1, y: 0, scale: 1 }
								: { opacity: 0, y: 40, scale: 0.97 }
						}
						transition={{ duration: 0.5, delay: 0.45, ease: "easeOut" }}
						whileHover={{ scale: 1.01, y: -2 }}
						whileTap={{ scale: 0.98 }}
					/>

					{/* Card 3: Sync in real time */}
					<BenefitCard
						icon={<ChartLine className="w-8 h-8 text-secondary-navy" />}
						title="Sync in real time"
						description="Connect with your team instantly to track progress and updates"
						initial={{ opacity: 0, y: 50, scale: 0.9 }}
						animate={
							isInView
								? { opacity: 1, y: 0, scale: 1 }
								: { opacity: 0, y: 50, scale: 0.9 }
						}
						transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
						whileHover={{ scale: 1.02, y: -5 }}
						whileTap={{ scale: 0.98 }}
					/>
				</div>

				{/* Horizontal Auto Scrolling Benefits */}
				<div className="relative w-full overflow-hidden py-8">
					{/* Left gradient overlay */}
					<div className="absolute left-0 top-0 w-16 h-full bg-gradient-to-r from-sky-100 to-transparent z-10 pointer-events-none"></div>
					
					{/* Right gradient overlay */}
					<div className="absolute right-0 top-0 w-16 h-full bg-gradient-to-l from-sky-100 to-transparent z-10 pointer-events-none"></div>
					
					<div
						className="flex gap-4 min-w-max animate-benefits-scroll"
						style={{
							animation: "benefits-scroll 18s linear infinite",
						}}
					>
						{benefits.map((benefit, idx) => (
							<div
								key={idx}
								className="flex items-center gap-3 px-7 py-2"
								style={{
									background: "#f5f5f5",
									borderRadius: "228px",
									boxShadow:
										"rgba(0,0,0,0.08) 0px 0.7px 0.7px -0.67px, " +
										"rgba(0,0,0,0.08) 0px 1.8px 1.8px -1.33px, " +
										"rgba(0,0,0,0.07) 0px 3.6px 3.6px -2px, " +
										"rgba(0,0,0,0.07) 0px 6.87px 6.87px -2.67px, " +
										"rgba(0,0,0,0.05) 0px 13.65px 13.65px -3.33px, " +
										"rgba(0,0,0,0.02) 0px 30px 30px -4px, " +
										"rgb(255,255,255) 0px 3px 1px 0px inset",
									opacity: 1,
								}}
							>
								<span className="flex items-center">
									{benefit.icon}
								</span>
								<span
									className="font-medium text-secondary-navy"
									style={{
										display: "flex",
										alignItems: "center",
									}}
								>
									{benefit.text}
								</span>
							</div>
						))}
						{/* Duplicate for seamless scroll */}
						{benefits.map((benefit, idx) => (
							<div
								key={`dup-${idx}`}
								className="flex items-center gap-3 px-7 py-2"
								style={{
									background: "#f5f5f5",
									borderRadius: "228px",
									boxShadow:
										"rgba(0,0,0,0.08) 0px 0.7px 0.7px -0.67px, " +
										"rgba(0,0,0,0.08) 0px 1.8px 1.8px -1.33px, " +
										"rgba(0,0,0,0.07) 0px 3.6px 3.6px -2px, " +
										"rgba(0,0,0,0.07) 0px 6.87px 6.87px -2.67px, " +
										"rgba(0,0,0,0.05) 0px 13.65px 13.65px -3.33px, " +
										"rgba(0,0,0,0.02) 0px 30px 30px -4px, " +
										"rgb(255,255,255) 0px 3px 1px 0px inset",
									opacity: 1,
								}}
							>
								<span className="flex items-center">
									{benefit.icon}
								</span>
								<span
									className="font-medium text-secondary-navy"
									style={{
										display: "flex",
										alignItems: "center",
									}}
								>
									{benefit.text}
								</span>
							</div>
						))}
					</div>
					<style>{`
            @keyframes benefits-scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}</style>
				</div>
			</motion.div>
		</section>
	);
};

export default Benefits;