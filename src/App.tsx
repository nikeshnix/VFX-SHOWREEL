/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Play, 
  Layers, 
  Cpu, 
  Mail, 
  Instagram, 
  Linkedin, 
  Zap,
  X,
  ArrowRight,
  Quote,
  User,
  History,
  MessageSquare
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { ShowreelSection, ShowreelModal, type ShowreelId } from "./components/ShowreelSection";
import { SoftwareLogo } from "./components/SoftwareLogos";
import { VFXHeroBackground } from "./components/VFXHeroBackground";

const SKILLS = [
  {
    category: "3D & Modeling",
    description: "Asset creation, sculpting, procedural modeling and geometry construction.",
    items: ["Blender", "Cinema 4D", "ZBrush", "Houdini"]
  },
  {
    category: "Real-time & Game Engines",
    description: "Interactive real-time environments, virtual production, and architectural visualization.",
    items: ["Unreal Engine 5", "Twinmotion"]
  },
  {
    category: "Compositing & Editing",
    description: "Node-based compositing, color grading, live grading, and editorial finishing.",
    items: ["Foundry Nuke", "Adobe After Effects", "DaVinci Resolve & Fusion"]
  },
  {
    category: "FX, Rendering & Simulation",
    description: "Physically based rendering, volumetric lighting, fluid dynamics, and procedural solvers.",
    items: ["Redshift", "Arnold", "Octane Render", "V-Ray", "Karma XPU"]
  },
  {
    category: "Tracking & Motion Capture",
    description: "Camera matching, matchmoving, 3D tracking, and camera solves.",
    items: ["3DEqualizer", "Boujou"]
  },
  {
    category: "AI & Procedural Tools",
    description: "Generative workflows, material texturing, character rigging, and animation pipelines.",
    items: ["ComfyUI", "Quixel Mixer", "iClone 8", "Character Creator 4"]
  }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeReelId, setActiveReelId] = useState<ShowreelId | null>(null);
  const [showHireModal, setShowHireModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!activeReelId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveReelId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeReelId]);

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
            {["Showreel", "Skills", "About", "Contact"].map((item) => (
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
        {/* Background Image Asset */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/aistudio/Golden_Wireframe_Sculptor_s_VFX_Workspace_4dd431ac.png" 
            alt="VFX Artist Workspace Background" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vfx-dark via-vfx-dark/60 to-vfx-dark/40" />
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
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button 
              type="button"
              onClick={() => setActiveReelId("movie")}
              className="group flex items-center gap-3 px-7 py-4 bg-vfx-gold text-black font-bold uppercase text-xs tracking-widest hover:bg-white transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Movie Showreel
            </button>
            <button 
              type="button"
              onClick={() => setActiveReelId("commercial")}
              className="group flex items-center gap-3 px-7 py-4 border border-white/25 bg-black/40 backdrop-blur-sm text-white font-bold uppercase text-xs tracking-widest hover:border-vfx-gold hover:text-vfx-gold transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Commercial Showreel
            </button>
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

      {/* Showreels Section (Movie & Commercial) */}
      <ShowreelSection onSelectReel={setActiveReelId} />

      {/* Skills & Software Stack Section */}
      <section id="skills" className="py-28 px-6 bg-vfx-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[radial-gradient(circle_at_100%_50%,rgba(212,175,55,0.05),transparent_70%)]" />
        
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="font-mono text-vfx-gold text-[10px] uppercase tracking-[0.4em]">Expertise & Toolset</span>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mt-4">Technical <br /> Software Stack</h2>
            </div>
            <p className="text-white/40 text-xs uppercase tracking-widest max-w-sm">
              Comprehensive industry-standard software stack mastered over 8+ years of production experience in film, advertising, and game cinematics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SKILLS.map((skillGroup, idx) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-8 relative group border border-white/10 hover:border-vfx-gold/40 transition-all duration-500 rounded-lg flex flex-col justify-between"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-vfx-gold to-transparent opacity-40 group-hover:opacity-100 transition-opacity" />
                
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[9px] text-vfx-gold uppercase tracking-widest">
                      Category 0{idx + 1}
                    </span>
                    <div className="w-7 h-7 rounded-full bg-vfx-gold/10 border border-vfx-gold/20 flex items-center justify-center text-vfx-gold font-mono text-[10px]">
                      {skillGroup.items.length}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold uppercase tracking-tight mb-2 text-white group-hover:text-vfx-gold transition-colors">
                    {skillGroup.category}
                  </h3>
                  {skillGroup.description && (
                    <p className="text-white/40 text-xs leading-relaxed mb-6">
                      {skillGroup.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2.5 pt-4 border-t border-white/5">
                  {skillGroup.items.map(item => (
                    <div 
                      key={item} 
                      title={item}
                      className="group/tool flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-md hover:border-vfx-gold/60 hover:bg-vfx-gold/10 transition-all duration-300 cursor-default"
                    >
                      <SoftwareLogo name={item} className="w-7 h-7 shrink-0 transition-transform group-hover/tool:scale-105" />
                      <span className="text-xs font-mono text-white/90 tracking-tight">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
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

      {/* Showreel Video Modal */}
      <ShowreelModal
        activeReelId={activeReelId}
        onClose={() => setActiveReelId(null)}
        onSwitchReel={setActiveReelId}
      />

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
