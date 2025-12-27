"use client";
import React, { useState, useEffect } from "react";
import ProjectsPageCard from "@/components/ui/non-shadcn/projectsPageCard";
import { motion, AnimatePresence } from "framer-motion";
import { PiFolderSimple } from "react-icons/pi";
import Badge from "@/components/ui/non-shadcn/Badge";
import { easeInOut } from "framer-motion";
import { ProjectCategory, Project } from "@/generated/prisma";

interface ProjectWithDisplay extends Project {
  imageSrc: string;
  profilePicSrc: string;
  date: string;
}

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

// Default placeholder images for projects
const getDefaultImage = (category: ProjectCategory) => {
  const images = {
    SideProject: "https://framerusercontent.com/images/bcARYTIoA0Ck8NWgQjFa5ECAG5U.png",
    ClientWork: "https://framerusercontent.com/images/q79GC6Azrlw3NN1LAB5nNx1dmY.png",
    OpenSource: "https://framerusercontent.com/images/GJz2sYUhLkJiRXHvKS189i1vKA.png",
  };
  return images[category];
};

const getDefaultProfilePic = (category: ProjectCategory) => {
  const profilePics = {
    SideProject: "https://framerusercontent.com/images/W7xYkGKzPzvnPv58ZBNzxS3JZI.jpg",
    ClientWork: "https://framerusercontent.com/images/uiCwnaEkTqs9OpUag37i2vd6g.jpg",
    OpenSource: "https://framerusercontent.com/images/oyA05MAlWsuC2to4Pg7eOb4go4.jpg",
  };
  return profilePics[category];
};

const tabs = ["ClientWork", "OpenSource", "SideProject"] as const;

// Animation variants
const fadeUpVariant = {
  hidden: { opacity: 0, y: 100 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 1,
      ease: easeInOut,
    },
  }),
};

const headerContainerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
      duration: 0.8,
      ease: easeInOut,
    },
  },
};

const cardListVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
      duration: 0.6,
      ease: easeInOut,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.1,
      staggerDirection: -1,
      duration: 0.4,
      ease: easeInOut,
    },
  },
};

const cardItemVariant = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: easeInOut,
    },
  },
  exit: {
    opacity: 0,
    y: 40,
    scale: 0.95,
    transition: {
      duration: 0.5,
      ease: easeInOut,
    },
  },
};

const tabVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: easeInOut,
    },
  }),
};

const dividerVariant = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: {
      duration: 1,
      ease: easeInOut,
    },
  },
};

const ProjectsPage = () => {
  const [selectedTab, setSelectedTab] = useState<(typeof tabs)[number]>("ClientWork");
  const [projects, setProjects] = useState<ProjectWithDisplay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        if (!response.ok) {
          throw new Error('Failed to fetch projects');
        }
        const data: Project[] = await response.json();
        
        // Transform projects to include display properties
        const transformedProjects: ProjectWithDisplay[] = data.map(project => ({
          ...project,
          imageSrc: getDefaultImage(project.category),
          profilePicSrc: getDefaultProfilePic(project.category),
          date: new Date(project.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          }),
        }));
        
        setProjects(transformedProjects);
      } catch (err) {
        console.error('Error fetching projects:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = selectedTab === "ClientWork" 
    ? projects 
    : projects.filter((project) => project.category === selectedTab);

  if (loading) {
    return (
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-secondary-navy">Loading projects...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        >
          <Badge
            icon={<PiFolderSimple className="w-5 h-5 text-gray-400" />}
            text="PROJECTS"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 2 }}
          />
        </motion.div>
        <motion.h2
          className="text-[2.2rem] md:text-5xl font-semibold text-secondary-navy mb-2 text-center mt-4 font-nulshock"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          Proven Impact &amp; Results
        </motion.h2>
        <motion.p
          className="text-secondary-navy text-base max-w-md mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        >
          AI agency that delivers smart solutions built to perform
        </motion.p>
      </motion.div>

      {/* Tabs */}
      <motion.div
        className="flex justify-center space-x-4 mb-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
              delayChildren: 0.4,
            },
          },
        }}
      >
        {tabs.map((tab, i) => (
          <motion.button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`flex-1 py-4 px-4 rounded-lg text-xs font-semibold transition-all duration-200 ${
              selectedTab === tab
                ? "bg-[#f5f5f5] text-gray-900 shadow-lg"
                : "bg-[#f5f5f5] text-gray-500"
            }`}
            style={{ boxShadow: cardShadow }}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.6,
                  ease: "easeOut",
                },
              },
            }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            {tab}
          </motion.button>
        ))}
      </motion.div>

      <motion.div
        className="w-full my-8"
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
      >
        <hr
          className="border-t-0 border-b border-dashed border-gray-200"
          style={{ height: 0, borderWidth: 1 }}
        />
      </motion.div>

      {/* Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedTab}
          className="space-y-6 space-x-4 md:w-[75%] mx-auto"
          variants={cardListVariant}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {filteredProjects.length === 0 ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-secondary-navy">No projects found in this category.</p>
            </motion.div>
          ) : (
            filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                variants={cardItemVariant}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ delay: idx * 0.08 }}
              >
                <ProjectsPageCard
                  imageSrc={project.mainImage || project.imageSrc}
                  profilePicSrc={project.profilePicSrc}
                  category={project.category}
                  date={project.date}
                  title={project.title}
                  description={project.description}
                  href={`/projects/${project.projectId}`}
                />
              </motion.div>
            ))
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default ProjectsPage;