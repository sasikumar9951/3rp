"use client";
import { ProjectCategory } from "@/generated/prisma";
import React from "react";
import Link from "next/link";

interface ProjectsPageCardProps {
  imageSrc: string;
  profilePicSrc: string;
  category: ProjectCategory;
  date: string;
  title: string;
  description: string;
  href?: string;
}

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

const ProjectsPageCard: React.FC<ProjectsPageCardProps> = ({
  imageSrc,
  profilePicSrc,
  category,
  date,
  title,
  description,
  href = "#",
}) => {
  return (
    <Link
      href={href}
      className="block md:w-3xl rounded-2xl shadow-lg overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 duration-200 border bg-white"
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
        <div className="flex items-center space-x-4">
          <div className="relative w-11 h-11 rounded-xl overflow-hidden shadow-md flex-shrink-0">
            <img
              src={profilePicSrc}
              alt={`${category} profile`}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-secondary-navy">{category}</span>
            <span className="text-xs text-secondary-navy">{date}</span>
          </div>
        </div>
        <h3 className="text-secondary-navy font-bold text-xl leading-snug mt-2">{title}</h3>
        <p className="text-secondary-navy text-base">{description}</p>
      </div>
    </Link>
  );
};

export default ProjectsPageCard;
