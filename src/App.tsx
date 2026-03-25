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
  X
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { z } from "zod";

// Validation Schema
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

// Mock Data
const PROJECTS = [
  {
    id: 1,
    title: "Celestial Collapse",
    category: "Simulation / FX",
    image: "https://picsum.photos/seed/vfx1/1200/800",
    description: "Complex particle simulation of a collapsing star using Houdini.",
    tools: ["Houdini", "Redshift", "Nuke"]
  },
  {
    id: 2,
    title: "Urban Decay",
    category: "Environment / Compositing",
    image: "https://picsum.photos/seed/vfx2/1200/800",
    description: "Photorealistic digital matte painting and 3D projection.",
    tools: ["Maya", "Substance", "Nuke"]
  },
  {
    id: 3,
    title: "Neon Pulse",
    category: "Motion Design",
    image: "https://picsum.photos/seed/vfx3/1200/800",
    description: "High-energy motion graphics for a global tech brand.",
    tools: ["After Effects", "C4D", "Octane"]
  },
  {
    id: 4,
    title: "The Breach",
    category: "Creature FX",
    image: "https://picsum.photos/seed/vfx4/1200/800",
    description: "Muscle and skin simulation for a cinematic creature sequence.",
    tools: ["ZBrush", "Maya", "Houdini"]
  },
  {
    id: 5,
    title: "Frozen Echo",
    category: "Environment / FX",
    image: "https://picsum.photos/seed/vfx5/1200/800",
    description: "Atmospheric snow and ice simulation for a high-fantasy feature.",
    tools: ["Houdini", "Arnold", "Nuke"]
  },
  {
    id: 6,
    title: "Shadow Protocol",
    category: "Compositing",
    image: "https://picsum.photos/seed/vfx6/1200/800",
    description: "Seamless integration of CG elements in a high-octane spy thriller.",
    tools: ["Nuke", "Maya", "3DEqualizer"]
  },
  {
    id: 7,
    title: "Quantum Rift",
    category: "Simulation / FX",
    image: "https://picsum.photos/seed/vfx7/1200/800",
    description: "Experimental visual effects for a mind-bending sci-fi sequence.",
    tools: ["Houdini", "Redshift", "After Effects"]
  },
  {
    id: 8,
    title: "Iron Vanguard",
    category: "Hard Surface / Lookdev",
    image: "https://picsum.photos/seed/vfx8/1200/800",
    description: "Detailed mechanical design and procedural texturing for a robotic army.",
    tools: ["Maya", "Mari", "Arnold"]
  },
  {
    id: 9,
    title: "Midnight City",
    category: "Environment / Lighting",
    image: "https://picsum.photos/seed/vfx9/1200/800",
    description: "Cyberpunk cityscape with complex neon lighting and reflections.",
    tools: ["Unreal Engine 5", "Maya", "Nuke"]
  },
  {
    id: 10,
    title: "Desert Storm",
    category: "Fluid Simulation",
    image: "https://picsum.photos/seed/vfx10/1200/800",
    description: "Large-scale sandstorm simulation with realistic dust and debris.",
    tools: ["Houdini", "Mantra", "Nuke"]
  },
  {
    id: 11,
    title: "Oceanic Abyss",
    category: "Water / FX",
    image: "https://picsum.photos/seed/vfx11/1200/800",
    description: "Deep-sea underwater environment with realistic bioluminescence.",
    tools: ["Houdini", "Redshift", "Nuke"]
  },
  {
    id: 12,
    title: "Galactic War",
    category: "Space / FX",
    image: "https://picsum.photos/seed/vfx12/1200/800",
    description: "Epic space battle with thousands of ships and explosions.",
    tools: ["Maya", "Houdini", "Nuke"]
  },
  {
    id: 13,
    title: "Cyber Genesis",
    category: "Motion Design",
    image: "https://picsum.photos/seed/vfx13/1200/800",
    description: "Futuristic title sequence for a sci-fi series.",
    tools: ["After Effects", "Cinema 4D", "Octane"]
  },
  {
    id: 14,
    title: "Ancient Ruins",
    category: "Environment / Matte Painting",
    image: "https://picsum.photos/seed/vfx14/1200/800",
    description: "Photorealistic reconstruction of an ancient lost city.",
    tools: ["Photoshop", "Maya", "Nuke"]
  },
  {
    id: 15,
    title: "Volcanic Fury",
    category: "Fire / Smoke FX",
    image: "https://picsum.photos/seed/vfx15/1200/800",
    description: "Realistic lava and smoke simulation for a volcanic eruption.",
    tools: ["Houdini", "Arnold", "Nuke"]
  },
  {
    id: 16,
    title: "Steampunk Skies",
    category: "Concept Art / 3D",
    image: "https://picsum.photos/seed/vfx16/1200/800",
    description: "Detailed steampunk airships and floating cities.",
    tools: ["Maya", "Substance", "V-Ray"]
  },
  {
    id: 17,
    title: "Digital Frontier",
    category: "Virtual Production",
    image: "https://picsum.photos/seed/vfx17/1200/800",
    description: "Real-time environments for a virtual production stage.",
    tools: ["Unreal Engine 5", "Maya", "Nuke"]
  },
  {
    id: 18,
    title: "Bio-Hazard",
    category: "Creature FX",
    image: "https://picsum.photos/seed/vfx18/1200/800",
    description: "Organic growth and mutation effects for a horror film.",
    tools: ["Houdini", "ZBrush", "Nuke"]
  },
  {
    id: 19,
    title: "Solar Flare",
    category: "Space / FX",
    image: "https://picsum.photos/seed/vfx19/1200/800",
    description: "Scientific visualization of a massive solar flare.",
    tools: ["Houdini", "Redshift", "Nuke"]
  },
  {
    id: 20,
    title: "Lunar Base",
    category: "Hard Surface / Lookdev",
    image: "https://picsum.photos/seed/vfx20/1200/800",
    description: "Detailed lunar base and rover design for a sci-fi feature.",
    tools: ["Maya", "Mari", "Arnold"]
  },
  {
    id: 21,
    title: "Time Warp",
    category: "Simulation / FX",
    image: "https://picsum.photos/seed/vfx21/1200/800",
    description: "Visualizing time travel with complex distortion effects.",
    tools: ["Houdini", "Nuke", "After Effects"]
  },
  {
    id: 22,
    title: "Jungle Hunt",
    category: "Environment / Compositing",
    image: "https://picsum.photos/seed/vfx22/1200/800",
    description: "Dense jungle environment with realistic foliage and lighting.",
    tools: ["Maya", "SpeedTree", "Arnold"]
  },
  {
    id: 23,
    title: "Arctic Expedition",
    category: "Environment / FX",
    image: "https://picsum.photos/seed/vfx23/1200/800",
    description: "Realistic arctic environment with icebergs and snow.",
    tools: ["Houdini", "Arnold", "Nuke"]
  },
  {
    id: 24,
    title: "Mars Colony",
    category: "Hard Surface / Lookdev",
    image: "https://picsum.photos/seed/vfx24/1200/800",
    description: "Detailed Mars colony and habitat design.",
    tools: ["Maya", "Mari", "Arnold"]
  },
  {
    id: 25,
    title: "Deep Space",
    category: "Space / FX",
    image: "https://picsum.photos/seed/vfx25/1200/800",
    description: "Vast deep-space environment with nebulae and star clusters.",
    tools: ["Houdini", "Redshift", "Nuke"]
  }
];

const SKILLS = [
  { category: "Software", items: ["Houdini", "Nuke", "Maya", "Cinema 4D", "ZBrush", "After Effects"] },
  { category: "Techniques", items: ["Fluid Simulation", "Particle FX", "Compositing", "Matte Painting", "Rigging", "Lighting"] },
  { category: "Renderers", items: ["Redshift", "Arnold", "Octane", "V-Ray"] }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const selectedProject = PROJECTS.find(p => p.id === selectedProjectId);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof ContactFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: any = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({ type: "success", message: data.message || "Message sent successfully!" });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus({ type: "error", message: data.error || "Failed to send message." });
      }
    } catch (error) {
      setSubmitStatus({ type: "error", message: "A network error occurred. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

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
            {["Showreel", "Projects", "Skills", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="hover:text-vfx-gold transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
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

      {/* Projects Grid */}
      <section id="projects" className="py-24 px-6 bg-[#0F0F0F] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="font-mono text-vfx-gold text-[10px] uppercase tracking-[0.3em]">Selected Works</span>
              <h2 className="text-5xl font-bold uppercase tracking-tighter mt-2">Project Demos</h2>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => scroll("left")}
                className="w-12 h-12 glass flex items-center justify-center hover:bg-vfx-gold hover:text-black transition-all"
              >
                <ChevronRight className="w-6 h-6 rotate-180" />
              </button>
              <button 
                onClick={() => scroll("right")}
                className="w-12 h-12 glass flex items-center justify-center hover:bg-vfx-gold hover:text-black transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div 
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="min-w-[300px] md:min-w-[450px] snap-start group cursor-pointer"
                onClick={() => setSelectedProjectId(project.id)}
              >
                <div className="relative aspect-[4/3] overflow-hidden mb-6">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-vfx-dark/20 group-hover:bg-transparent transition-colors" />
                  
                  {/* Hover Details */}
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 glass rounded-full flex items-center justify-center">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-mono text-vfx-gold text-[10px] uppercase tracking-widest mb-2">{project.category}</p>
                    <h3 className="text-xl font-bold uppercase tracking-tight mb-3">{project.title}</h3>
                    <p className="text-white/50 text-xs max-w-md leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map(tool => (
                        <span key={tool} className="text-[8px] font-mono uppercase px-2 py-1 bg-white/5 border border-white/10">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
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

      {/* Footer / Contact */}
      <footer id="contact" className="py-24 px-6 border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
            <div>
              <h2 className="font-serif italic text-5xl mb-8">Let's build <br /> something epic.</h2>
              <p className="text-white/50 max-w-sm mb-8">
                Available for freelance projects and full-time opportunities in film, advertising, and game cinematics.
              </p>
              <div className="flex gap-6">
                <a href="#" className="w-12 h-12 glass flex items-center justify-center hover:text-vfx-gold transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 glass flex items-center justify-center hover:text-vfx-gold transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 glass flex items-center justify-center hover:text-vfx-gold transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div className="glass p-10">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full bg-white/5 border ${errors.name ? "border-red-500" : "border-white/10"} px-4 py-3 text-sm focus:border-vfx-gold outline-none transition-colors`} 
                    />
                    {errors.name && <p className="text-[10px] text-red-500 uppercase tracking-widest">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full bg-white/5 border ${errors.email ? "border-red-500" : "border-white/10"} px-4 py-3 text-sm focus:border-vfx-gold outline-none transition-colors`} 
                    />
                    {errors.email && <p className="text-[10px] text-red-500 uppercase tracking-widest">{errors.email}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Message</label>
                  <textarea 
                    name="message"
                    rows={4} 
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full bg-white/5 border ${errors.message ? "border-red-500" : "border-white/10"} px-4 py-3 text-sm focus:border-vfx-gold outline-none transition-colors resize-none`} 
                  />
                  {errors.message && <p className="text-[10px] text-red-500 uppercase tracking-widest">{errors.message}</p>}
                </div>
                
                <AnimatePresence>
                  {submitStatus && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`p-4 text-[10px] uppercase tracking-widest border ${submitStatus.type === "success" ? "bg-green-500/10 border-green-500/50 text-green-500" : "bg-red-500/10 border-red-500/50 text-red-500"}`}
                    >
                      {submitStatus.message}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-white text-black font-bold uppercase text-xs tracking-widest hover:bg-vfx-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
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
    </div>
  );
}
