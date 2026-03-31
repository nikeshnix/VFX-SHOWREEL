/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Play, 
  Layers, 
  Cpu, 
  Monitor, 
  Mail, 
  Instagram, 
  Linkedin, 
  ExternalLink,
  ChevronRight,
  Zap,
  Box,
  Camera,
  X,
  ArrowRight,
  Quote,
  User,
  History,
  Phone,
  MessageSquare
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

// Mock Data - Replace images in public/assets/projects/ with your own files
const PROJECTS = [
  {
    id: 1,
    title: "Celestial Collapse",
    category: "Simulation / FX",
    image: "/assets/projects/project-1.jpg",
    description: "Complex particle simulation of a collapsing star using Houdini.",
    tools: ["Houdini", "Redshift", "Nuke"]
  },
  {
    id: 2,
    title: "Urban Decay",
    category: "Environment / Compositing",
    image: "/assets/projects/project-2.jpg",
    description: "Photorealistic digital matte painting and 3D projection.",
    tools: ["Maya", "Substance", "Nuke"]
  },
  {
    id: 3,
    title: "Neon Pulse",
    category: "Motion Design",
    image: "/assets/projects/project-3.jpg",
    description: "High-energy motion graphics for a global tech brand.",
    tools: ["After Effects", "C4D", "Octane"]
  },
  {
    id: 4,
    title: "The Breach",
    category: "Creature FX",
    image: "/assets/projects/project-4.jpg",
    description: "Muscle and skin simulation for a cinematic creature sequence.",
    tools: ["ZBrush", "Maya", "Houdini"]
  },
  {
    id: 5,
    title: "Frozen Echo",
    category: "Environment / FX",
    image: "/assets/projects/project-5.jpg",
    description: "Atmospheric snow and ice simulation for a high-fantasy feature.",
    tools: ["Houdini", "Arnold", "Nuke"]
  },
  {
    id: 6,
    title: "Shadow Protocol",
    category: "Compositing",
    image: "/assets/projects/project-6.jpg",
    description: "Seamless integration of CG elements in a high-octane spy thriller.",
    tools: ["Nuke", "Maya", "3DEqualizer"]
  },
  {
    id: 7,
    title: "Quantum Rift",
    category: "Simulation / FX",
    image: "/assets/projects/project-7.jpg",
    description: "Experimental visual effects for a mind-bending sci-fi sequence.",
    tools: ["Houdini", "Redshift", "After Effects"]
  },
  {
    id: 8,
    title: "Iron Vanguard",
    category: "Hard Surface / Lookdev",
    image: "/assets/projects/project-8.jpg",
    description: "Detailed mechanical design and procedural texturing for a robotic army.",
    tools: ["Maya", "Mari", "Arnold"]
  },
  {
    id: 9,
    title: "Midnight City",
    category: "Environment / Lighting",
    image: "/assets/projects/project-9.jpg",
    description: "Cyberpunk cityscape with complex neon lighting and reflections.",
    tools: ["Unreal Engine 5", "Maya", "Nuke"]
  },
  {
    id: 10,
    title: "Desert Storm",
    category: "Fluid Simulation",
    image: "/assets/projects/project-10.jpg",
    description: "Large-scale sandstorm simulation with realistic dust and debris.",
    tools: ["Houdini", "Mantra", "Nuke"]
  },
  {
    id: 11,
    title: "Oceanic Abyss",
    category: "Water / FX",
    image: "/assets/projects/project-11.jpg",
    description: "Deep-sea underwater environment with realistic bioluminescence.",
    tools: ["Houdini", "Redshift", "Nuke"]
  },
  {
    id: 12,
    title: "Galactic War",
    category: "Space / FX",
    image: "/assets/projects/project-12.jpg",
    description: "Epic space battle with thousands of ships and explosions.",
    tools: ["Maya", "Houdini", "Nuke"]
  },
  {
    id: 13,
    title: "Cyber Genesis",
    category: "Motion Design",
    image: "/assets/projects/project-13.jpg",
    description: "Futuristic title sequence for a sci-fi series.",
    tools: ["After Effects", "Cinema 4D", "Octane"]
  },
  {
    id: 14,
    title: "Ancient Ruins",
    category: "Environment / Matte Painting",
    image: "/assets/projects/project-14.jpg",
    description: "Photorealistic reconstruction of an ancient lost city.",
    tools: ["Photoshop", "Maya", "Nuke"]
  },
  {
    id: 15,
    title: "Volcanic Fury",
    category: "Fire / Smoke FX",
    image: "/assets/projects/project-15.jpg",
    description: "Realistic lava and smoke simulation for a volcanic eruption.",
    tools: ["Houdini", "Arnold", "Nuke"]
  },
  {
    id: 16,
    title: "Steampunk Skies",
    category: "Concept Art / 3D",
    image: "/assets/projects/project-16.jpg",
    description: "Detailed steampunk airships and floating cities.",
    tools: ["Maya", "Substance", "V-Ray"]
  },
  {
    id: 17,
    title: "Digital Frontier",
    category: "Virtual Production",
    image: "/assets/projects/project-17.jpg",
    description: "Real-time environments for a virtual production stage.",
    tools: ["Unreal Engine 5", "Maya", "Nuke"]
  },
  {
    id: 18,
    title: "Bio-Hazard",
    category: "Creature FX",
    image: "/assets/projects/project-18.jpg",
    description: "Organic growth and mutation effects for a horror film.",
    tools: ["Houdini", "ZBrush", "Nuke"]
  },
  {
    id: 19,
    title: "Solar Flare",
    category: "Space / FX",
    image: "/assets/projects/project-19.jpg",
    description: "Scientific visualization of a massive solar flare.",
    tools: ["Houdini", "Redshift", "Nuke"]
  },
  {
    id: 20,
    title: "Lunar Base",
    category: "Hard Surface / Lookdev",
    image: "/assets/projects/project-20.jpg",
    description: "Detailed lunar base and rover design for a sci-fi feature.",
    tools: ["Maya", "Mari", "Arnold"]
  },
  {
    id: 21,
    title: "Time Warp",
    category: "Simulation / FX",
    image: "/assets/projects/project-21.jpg",
    description: "Visualizing time travel with complex distortion effects.",
    tools: ["Houdini", "Nuke", "After Effects"]
  },
  {
    id: 22,
    title: "Jungle Hunt",
    category: "Environment / Compositing",
    image: "/assets/projects/project-22.jpg",
    description: "Dense jungle environment with realistic foliage and lighting.",
    tools: ["Maya", "SpeedTree", "Arnold"]
  },
  {
    id: 23,
    title: "Arctic Expedition",
    category: "Environment / FX",
    image: "/assets/projects/project-23.jpg",
    description: "Realistic arctic environment with icebergs and snow.",
    tools: ["Houdini", "Arnold", "Nuke"]
  },
  {
    id: 24,
    title: "Mars Colony",
    category: "Hard Surface / Lookdev",
    image: "/assets/projects/project-24.jpg",
    description: "Detailed Mars colony and habitat design.",
    tools: ["Maya", "Mari", "Arnold"]
  },
  {
    id: 25,
    title: "Deep Space",
    category: "Space / FX",
    image: "/assets/projects/project-25.jpg",
    description: "Vast deep-space environment with nebulae and star clusters.",
    tools: ["Houdini", "Redshift", "Nuke"]
  }
];

const RD_PROJECTS = [
  {
    id: "rd1",
    title: "Neural Fluidity",
    image: "/assets/rd/rd-1.jpg",
    description: "AI-driven fluid simulation experiments using custom neural networks.",
    year: "2026",
    status: "In Progress",
    tags: ["AI", "Fluid Sim", "Python"]
  },
  {
    id: "rd2",
    title: "Quantum Shaders",
    image: "/assets/rd/rd-2.jpg",
    description: "Research into non-Euclidean geometry rendering in real-time.",
    year: "2025",
    status: "Completed",
    tags: ["GLSL", "Math", "Real-time"]
  },
  {
    id: "rd3",
    title: "Bioluminescent Growth",
    image: "/assets/rd/rd-3.jpg",
    description: "Procedural growth algorithms inspired by deep-sea organisms.",
    year: "2025",
    status: "Completed",
    tags: ["Procedural", "Houdini", "VEX"]
  }
];

const ARTSTATION_IMAGES = [
  { id: 1, url: "/assets/artstation/art-1.jpg", title: "Cyberpunk Alley" },
  { id: 2, url: "/assets/artstation/art-2.jpg", title: "Mecha Unit 01" },
  { id: 3, url: "/assets/artstation/art-3.jpg", title: "Lost Temple" },
  { id: 4, url: "/assets/artstation/art-4.jpg", title: "Space Station Interior" },
  { id: 5, url: "/assets/artstation/art-5.jpg", title: "Alien Flora" },
  { id: 6, url: "/assets/artstation/art-6.jpg", title: "Wasteland Scavenger" },
];

const SKILLS = [
  { category: "Software", items: ["Houdini", "Nuke", "Maya", "Cinema 4D", "ZBrush", "After Effects"] },
  { category: "Techniques", items: ["Fluid Simulation", "Particle FX", "Compositing", "Matte Painting", "Rigging", "Lighting"] },
  { category: "Renderers", items: ["Redshift", "Arnold", "Octane", "V-Ray"] }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [showHireModal, setShowHireModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const itemsPerPage = 6;
  const scrollRef = useRef<HTMLDivElement>(null);

  const selectedProject = PROJECTS.find(p => p.id === selectedProjectId);
  
  const totalPages = Math.ceil(PROJECTS.length / itemsPerPage);
  const currentProjects = showAllProjects 
    ? PROJECTS 
    : PROJECTS.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const scroll = (direction: "left" | "right") => {
    if (direction === "left") {
      setCurrentPage(prev => Math.max(prev - 1, 1));
    } else {
      setCurrentPage(prev => Math.min(prev + 1, totalPages));
    }
    // Scroll to top of projects section when changing page
    const section = document.getElementById('projects');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-vfx-gold selection:text-black">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "glass py-4" : "py-8"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-vfx-gold rounded-sm flex items-center justify-center">
              <span className="text-black font-bold text-xs">VX</span>
            </div>
            <span className="font-serif italic text-lg tracking-wider">Nikesh Nixon J</span>
          </motion.div>
          
          <div className="hidden md:flex gap-8 text-xs uppercase tracking-[0.2em] font-medium">
            {["Showreel", "Projects", "R&D", "ArtStation", "Skills", "About", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(/&/g, '').replace(/ /g, '')}`}
                className="hover:text-vfx-gold transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowHireModal(true)}
            className="px-4 py-2 border border-white/20 text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all"
          >
            Hire Me
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-vfx-dark/50 to-vfx-dark" />
          <img 
            src="https://picsum.photos/seed/vfxhero/1920/1080?blur=4" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1),transparent_70%)]" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-vfx-gold text-xs tracking-[0.4em] uppercase mb-6"
          >
            Visual Effects & Technical Art
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="font-serif text-6xl md:text-9xl italic leading-tight mb-8 text-glow"
          >
            Nikesh <br /> 
            <span className="not-italic font-sans font-bold uppercase tracking-tighter">Nixon J</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center"
          >
            <button 
              onClick={() => setActiveVideo("https://player.vimeo.com/video/937771636")}
              className="group flex items-center gap-4 px-8 py-4 bg-vfx-gold text-black font-bold uppercase text-xs tracking-widest hover:bg-white transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              Watch Showreel
            </button>
            <p className="text-white/40 text-[10px] uppercase tracking-widest max-w-[200px] text-left leading-relaxed">
              Specializing in high-end simulation and photorealistic compositing.
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
          <div className="w-[1px] h-12 bg-white" />
          <span className="text-[8px] uppercase tracking-widest">Scroll</span>
        </motion.div>
      </section>

      {/* Showreel Section */}
      <section id="showreel" className="py-24 px-6 bg-vfx-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="font-serif italic text-4xl mb-2">The Showreel</h2>
              <p className="text-white/50 text-sm font-mono">2025 - 2026 Collection</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full text-[10px] uppercase tracking-widest">
                <Zap className="w-3 h-3 text-vfx-gold" /> 4K Resolution
              </div>
              <div className="flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full text-[10px] uppercase tracking-widest">
                <Camera className="w-3 h-3 text-vfx-gold" /> Cinematic
              </div>
            </div>
          </div>

          <motion.div 
            whileHover={{ scale: 1.01 }}
            onClick={() => setActiveVideo("https://player.vimeo.com/video/937771636")}
            className="relative aspect-video glass overflow-hidden group cursor-pointer"
          >
            <img 
              src="https://picsum.photos/seed/showreel/1920/1080" 
              alt="Showreel Thumbnail" 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <Play className="w-6 h-6 text-black fill-current ml-1" />
                </div>
              </div>
            </div>
            
            {/* Overlay Info */}
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex justify-between items-end">
                <div>
                  <p className="font-mono text-vfx-gold text-[10px] uppercase tracking-widest mb-1">Featured Work</p>
                  <h3 className="text-2xl font-bold uppercase tracking-tighter">Full Portfolio Reel</h3>
                </div>
                <span className="font-mono text-xs opacity-50">02:45</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid - Paginated Grid */}
      <section id="projects" className="py-32 px-6 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
            <div>
              <span className="font-mono text-vfx-gold text-[10px] uppercase tracking-[0.4em]">Project Gallery</span>
              <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mt-4 leading-none">Selected <br /> Works</h2>
              <p className="text-white/40 text-xs mt-6 uppercase tracking-widest">
                {showAllProjects 
                  ? `Showing All ${PROJECTS.length} Projects` 
                  : `Page ${currentPage} of ${totalPages} • ${PROJECTS.length} Total Projects`}
              </p>
            </div>
            {!showAllProjects && (
              <div className="flex gap-4">
                <button 
                  onClick={() => scroll("left")}
                  disabled={currentPage === 1}
                  className={`w-14 h-14 glass flex items-center justify-center transition-all rounded-full border border-white/10 ${currentPage === 1 ? "opacity-20 cursor-not-allowed" : "hover:bg-vfx-gold hover:text-black"}`}
                >
                  <ChevronRight className="w-6 h-6 rotate-180" />
                </button>
                <button 
                  onClick={() => scroll("right")}
                  disabled={currentPage === totalPages}
                  className={`w-14 h-14 glass flex items-center justify-center transition-all rounded-full border border-white/10 ${currentPage === totalPages ? "opacity-20 cursor-not-allowed" : "hover:bg-vfx-gold hover:text-black"}`}
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {currentProjects.map((project, idx) => (
              <motion.div 
                key={project.id} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group cursor-pointer relative"
                onClick={() => setSelectedProjectId(project.id)}
              >
                {/* Card Stack Effect - Visual Layers */}
                <div className="absolute inset-0 bg-vfx-gold/20 translate-x-4 translate-y-4 -z-20 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-lg blur-sm" />
                <div className="absolute inset-0 bg-white/5 translate-x-2 translate-y-2 -z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 border border-white/10 rounded-lg" />

                <div className="relative aspect-[4/3] overflow-hidden mb-8 border border-white/10 shadow-2xl transition-all duration-700 group-hover:-translate-y-4 group-hover:-translate-x-2 rounded-lg">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-vfx-dark/30 group-hover:bg-transparent transition-colors duration-700" />
                  
                  {/* Category Badge */}
                  <div className="absolute bottom-6 left-6">
                    <span className="px-3 py-1.5 glass text-[9px] uppercase tracking-[0.2em] font-mono border border-white/10 rounded-sm">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="px-2 transition-all duration-500 group-hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold uppercase tracking-tight group-hover:text-vfx-gold transition-colors duration-500 leading-none">
                      {project.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-vfx-gold opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0" />
                  </div>
                  <p className="text-white/40 text-xs leading-relaxed mb-4 line-clamp-2 font-light">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 opacity-40 group-hover:opacity-100 transition-all duration-500">
                    {project.tools.slice(0, 2).map(tool => (
                      <span key={tool} className="text-[7px] font-mono uppercase px-2 py-0.5 border border-white/10 rounded-sm">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Index Counter */}
                <div className="absolute -top-4 -left-2 font-mono text-[7px] opacity-20 group-hover:opacity-100 group-hover:text-vfx-gold transition-all duration-500">
                  {(currentPage - 1) * itemsPerPage + idx + 1} / {PROJECTS.length}
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Pagination Dots */}
          {!showAllProjects && (
            <div className="flex justify-center gap-3 mt-20">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`h-1 transition-all duration-500 rounded-full ${currentPage === i + 1 ? "w-12 bg-vfx-gold" : "w-4 bg-white/10 hover:bg-white/20"}`}
                />
              ))}
            </div>
          )}

          {/* View All Projects Button */}
          <div className="flex justify-center mt-16">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setShowAllProjects(!showAllProjects);
                if (!showAllProjects) {
                  const section = document.getElementById('projects');
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              className="group flex items-center gap-6 px-12 py-6 border border-white/10 hover:border-vfx-gold/50 transition-all duration-500 relative overflow-hidden bg-white/5"
            >
              <div className="absolute inset-0 bg-vfx-gold/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
              <span className="relative z-10 text-[10px] uppercase tracking-[0.4em] font-bold">
                {showAllProjects ? "Show Less" : "View All Projects"}
              </span>
              <ArrowRight className={`relative z-10 w-5 h-5 text-vfx-gold transition-all duration-500 ${showAllProjects ? "rotate-90" : "group-hover:translate-x-2"}`} />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Personal Projects & R&D Section */}
      <section id="rd" className="py-32 px-6 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
            <div>
              <span className="font-mono text-vfx-gold text-[10px] uppercase tracking-[0.4em]">Experimental</span>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mt-4">Personal Projects <br /> & R&D</h2>
            </div>
            <p className="text-white/30 text-xs uppercase tracking-widest max-w-xs">
              Where technical curiosity meets artistic exploration. These projects focus on pushing the boundaries of current VFX workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RD_PROJECTS.map((rd, idx) => (
              <motion.div
                key={rd.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 relative overflow-hidden"
              >
                {/* Project Image */}
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={rd.image} 
                    alt={rd.title} 
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  
                  <div className="absolute top-4 right-4">
                    <span className={`text-[8px] uppercase tracking-widest px-2 py-1 rounded-full border backdrop-blur-md ${rd.status === 'In Progress' ? 'border-vfx-gold text-vfx-gold bg-vfx-gold/10' : 'border-white/20 text-white/40 bg-white/5'}`}>
                      {rd.status}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <div className="mb-8">
                    <p className="font-mono text-[10px] text-white/20 mb-2">{rd.year}</p>
                    <h3 className="text-2xl font-bold uppercase tracking-tight group-hover:text-vfx-gold transition-colors mb-4">
                      {rd.title}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed">
                      {rd.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {rd.tags.map(tag => (
                      <span key={tag} className="text-[8px] font-mono uppercase text-white/30 px-2 py-1 border border-white/5 rounded-sm">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative corner */}
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-white/10 group-hover:border-vfx-gold/50 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ArtStation Section */}
      <section id="artstation" className="py-32 px-6 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="font-mono text-vfx-gold text-[10px] uppercase tracking-[0.4em]">Digital Art</span>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mt-4">ArtStation <br /> Highlights</h2>
            </div>
            <a 
              href="https://www.artstation.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold hover:text-vfx-gold transition-colors"
            >
              View Full Profile <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {ARTSTATION_IMAGES.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative aspect-square overflow-hidden group cursor-crosshair"
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6 text-center">
                  <div>
                    <p className="text-vfx-gold font-mono text-[8px] uppercase tracking-[0.3em] mb-2">Artwork #{img.id}</p>
                    <h3 className="text-sm font-bold uppercase tracking-tight leading-tight">{img.title}</h3>
                  </div>
                </div>
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-4 h-4 border-l border-t border-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-r border-b border-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section - Hardware Style */}
      <section id="skills" className="py-24 px-6 bg-vfx-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[radial-gradient(circle_at_100%_50%,rgba(212,175,55,0.05),transparent_70%)]" />
        
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1">
              <h2 className="text-4xl font-bold uppercase tracking-tighter mb-6">Technical <br /> Skillset</h2>
              <p className="text-white/40 text-sm leading-relaxed mb-8">
                A comprehensive stack of industry-standard tools and specialized techniques for high-end visual storytelling.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 glass flex items-center justify-center group-hover:text-vfx-gold transition-colors">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Processing</p>
                    <p className="text-sm font-bold">High-End Simulation</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 glass flex items-center justify-center group-hover:text-vfx-gold transition-colors">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Workflow</p>
                    <p className="text-sm font-bold">Deep Compositing</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
              {SKILLS.map((skillGroup, idx) => (
                <div key={idx} className="glass p-8 relative group">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-vfx-gold/50 to-transparent" />
                  <p className="font-mono text-vfx-gold text-[10px] uppercase tracking-widest mb-6">{skillGroup.category}</p>
                  <ul className="space-y-4">
                    {skillGroup.items.map(item => (
                      <li key={item} className="flex items-center gap-3 text-sm text-white/70 group-hover:text-white transition-colors">
                        <div className="w-1 h-1 bg-vfx-gold rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About & Philosophy Section */}
      <section id="about" className="py-32 px-6 bg-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-vfx-gold/30 to-transparent" />
        
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-mono text-vfx-gold text-[10px] uppercase tracking-[0.4em] mb-4 block">The Artist</span>
              <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-8 leading-none">
                Nikesh <br /> Nixon J
              </h2>
              <div className="space-y-6 text-white/60 text-lg leading-relaxed">
                <p>
                  With a background rooted in the intersection of traditional art and cutting-edge technology, I specialize in creating immersive digital experiences that push the boundaries of visual storytelling.
                </p>
                <p>
                  My journey in the VFX industry has been driven by a relentless pursuit of realism and emotional resonance. From complex fluid simulations to intricate environment design, every pixel is crafted with a purpose.
                </p>
              </div>
              
              <div className="mt-12 grid grid-cols-2 gap-8">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                    <History className="w-4 h-4 text-vfx-gold" />
                    <p className="text-vfx-gold font-bold text-3xl">8+</p>
                  </div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">Years Experience</p>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="w-4 h-4 text-vfx-gold" />
                    <p className="text-vfx-gold font-bold text-3xl">150+</p>
                  </div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">Projects Delivered</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="glass p-10 md:p-16 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-vfx-gold/10 blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-vfx-gold/20 transition-colors" />
                
                <Quote className="w-12 h-12 text-vfx-gold/20 mb-8" />
                <h3 className="text-2xl md:text-3xl font-serif italic mb-8 leading-snug">
                  "My philosophy is simple: technology should be invisible. The goal is not to show off a simulation, but to evoke a feeling that stays with the audience long after the screen goes dark."
                </h3>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-vfx-gold/20 flex items-center justify-center border border-vfx-gold/30">
                    <User className="w-6 h-6 text-vfx-gold" />
                  </div>
                  <div>
                    <p className="font-bold uppercase tracking-tighter">Artistic Philosophy</p>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Core Values</p>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-r-2 border-b-2 border-vfx-gold/30 -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 border-l-2 border-t-2 border-vfx-gold/30 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="py-24 px-6 border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif italic text-5xl md:text-7xl mb-8 leading-tight">
                Let's build <br /> something epic.
              </h2>
              <p className="text-white/50 max-w-xl mx-auto mb-12 text-lg">
                Available for freelance projects and full-time opportunities in film, advertising, and game cinematics.
              </p>
              
              <div className="flex flex-wrap justify-center gap-8">
                <a href="mailto:nikeshnixon721999@gmail.com" className="group flex flex-col items-center gap-4">
                  <div className="w-16 h-16 glass flex items-center justify-center group-hover:bg-vfx-gold group-hover:text-black transition-all duration-500 rounded-full">
                    <Mail className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 group-hover:text-vfx-gold transition-colors">Email Me</span>
                </a>
                <a 
                  href="https://www.linkedin.com/in/nikesh-nixon-j-358604168/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-4"
                >
                  <div className="w-16 h-16 glass flex items-center justify-center group-hover:bg-vfx-gold group-hover:text-black transition-all duration-500 rounded-full">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 group-hover:text-vfx-gold transition-colors">LinkedIn</span>
                </a>
                <a 
                  href="https://www.instagram.com/nikesh_nixon/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-4"
                >
                  <div className="w-16 h-16 glass flex items-center justify-center group-hover:bg-vfx-gold group-hover:text-black transition-all duration-500 rounded-full">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 group-hover:text-vfx-gold transition-colors">Instagram</span>
                </a>
              </div>
            </motion.div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-white/5 gap-6 text-[10px] uppercase tracking-widest text-white/30">
            <p>© 2026 VFX Artist Portfolio. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Detail View */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-10 overflow-y-auto"
          >
            <div 
              className="fixed inset-0 bg-black/98 backdrop-blur-xl" 
              onClick={() => setSelectedProjectId(null)}
            />
            
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="relative w-full max-w-6xl bg-vfx-dark border border-white/10 shadow-2xl overflow-hidden"
            >
              <button 
                onClick={() => setSelectedProjectId(null)}
                className="absolute top-6 right-6 z-20 w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-vfx-gold hover:text-black transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-black">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-vfx-dark via-transparent to-transparent opacity-60" />
                </div>

                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <p className="font-mono text-vfx-gold text-xs uppercase tracking-[0.3em] mb-4">
                    {selectedProject.category}
                  </p>
                  <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-8 leading-none">
                    {selectedProject.title}
                  </h2>
                  
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-3">Project Overview</h4>
                      <p className="text-lg text-white/70 leading-relaxed">
                        {selectedProject.description}
                        {" "}This project involved complex technical challenges in visual storytelling, focusing on photorealistic integration and advanced simulation techniques.
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-3">Technical Stack</h4>
                      <div className="flex flex-wrap gap-3">
                        {selectedProject.tools.map(tool => (
                          <span key={tool} className="px-4 py-2 bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-widest">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-white/30 mb-3">Behind the Scenes</h4>
                      <div className="aspect-video bg-white/5 border border-white/10 overflow-hidden relative group/bts">
                        <img 
                          src={`https://picsum.photos/seed/${selectedProject.id}_bts/800/450?grayscale`} 
                          alt="Process GIF" 
                          className="w-full h-full object-cover opacity-40 group-hover/bts:opacity-100 transition-opacity duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-[8px] uppercase tracking-[0.4em] font-mono text-white/20 group-hover/bts:text-vfx-gold transition-colors">
                            Process_Breakdown.gif
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-8 border-t border-white/5 flex gap-6">
                      <button 
                        onClick={() => setSelectedProjectId(null)}
                        className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold hover:text-vfx-gold transition-colors"
                      >
                        <ChevronRight className="w-4 h-4 rotate-180" />
                        Back to Gallery
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          >
            <div 
              className="absolute inset-0 bg-black/95 backdrop-blur-sm" 
              onClick={() => setActiveVideo(null)}
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video glass overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-vfx-gold hover:text-black transition-all"
              >
                <X className="w-5 h-5" />
              </button>
              
              <iframe
                src={activeVideo}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hire Me Modal */}
      <AnimatePresence>
        {showHireModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-6"
          >
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-md" 
              onClick={() => setShowHireModal(false)}
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md glass p-10 text-center shadow-2xl border border-white/10"
            >
              <button 
                onClick={() => setShowHireModal(false)}
                className="absolute top-4 right-4 w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-vfx-gold hover:text-black transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-24 h-24 rounded-full mx-auto mb-8 border-2 border-vfx-gold/30 p-1 overflow-hidden">
                <div className="w-full h-full rounded-full overflow-hidden bg-vfx-gold/10 flex items-center justify-center">
                  <img 
                    src="/assets/profile.jpg" 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback if image is missing
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement?.insertAdjacentHTML('beforeend', '<div class="text-vfx-gold"><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>');
                    }}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <h2 className="text-3xl font-bold uppercase tracking-tighter mb-2">Hire Me</h2>
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-10">Let's collaborate on your next project</p>

              <div className="space-y-4">
                <a 
                  href="https://wa.me/919087609809" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 glass hover:bg-vfx-gold hover:text-black transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-black/10">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-[8px] uppercase tracking-widest opacity-50">WhatsApp</p>
                      <p className="text-sm font-bold">+91 90876 09809</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
                </a>

                <a 
                  href="mailto:nikeshnixon721999@gmail.com" 
                  className="flex items-center justify-between p-4 glass hover:bg-white hover:text-black transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-black/10">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-[8px] uppercase tracking-widest opacity-50">Email</p>
                      <p className="text-sm font-bold">nikeshnixon721999@gmail.com</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
                </a>
              </div>

              <p className="mt-10 text-[8px] uppercase tracking-[0.3em] text-white/20">
                Based in India • Available Worldwide
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
