
import React, { useState } from 'react';
import { 
  Plane, 
  ChevronRight, 
  Linkedin, 
  Mail, 
  ArrowUpRight,
  Menu,
  X,
  Globe,
  Camera,
  Settings,
  Activity,
  Layers,
  Crosshair,
  Hexagon
} from 'lucide-react';
import { 
  HERO_TAGLINE, 
  ABOUT_STORY, 
  PROJECTS, 
  LU_TEAMS_PITCH, 
  SEO_STRATEGY 
} from './constants';
import { Project } from './types';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#050505]/90 backdrop-blur-xl border-b border-white/5 px-6 py-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 border border-white/10 flex items-center justify-center font-black text-sm tracking-tighter hover:border-white transition-all cursor-default group">
            <span className="group-hover:scale-110 transition-transform">PR</span>
          </div>
          <div className="flex flex-col">
            <span className="font-black tracking-tighter text-lg uppercase leading-none">Paweł Rzepecki</span>
            <span className="text-[9px] mono text-gray-600 uppercase tracking-[0.4em] mt-1.5 font-bold">Aerospace Technical Lead</span>
          </div>
        </div>
        
        <div className="hidden md:flex gap-12 text-[10px] font-black uppercase tracking-[0.4em] text-gray-600">
          <a href="#about" className="hover:text-white transition-colors">Foundation</a>
          <a href="#projects" className="hover:text-white transition-colors">Structures</a>
          <a href="#lu-teams" className="hover:text-white transition-colors">LU Teams</a>
          <a href="#seo" className="hover:text-white transition-colors">Strategy</a>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#050505] p-10 flex flex-col gap-8 border-b border-white/10">
          <a href="#about" onClick={() => setIsOpen(false)} className="text-xs font-black uppercase tracking-[0.3em]">Foundation</a>
          <a href="#projects" onClick={() => setIsOpen(false)} className="text-xs font-black uppercase tracking-[0.3em]">Structures</a>
          <a href="#lu-teams" onClick={() => setIsOpen(false)} className="text-xs font-black uppercase tracking-[0.3em]">LU Teams</a>
          <a href="#seo" onClick={() => setIsOpen(false)} className="text-xs font-black uppercase tracking-[0.3em]">Strategy</a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-48 pb-32 px-6 overflow-hidden min-h-screen flex items-center">
      {/* Background Gear Anchor (Visual Metaphor) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none scale-[1.2]">
        <Settings size={1400} strokeWidth={0.5} className="text-white animate-spin-slow" />
      </div>
      
      {/* Technical Grid Lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '100px 100px'}}></div>

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-[2px] w-16 bg-white/20" />
          <span className="text-[11px] font-black uppercase tracking-[0.6em] text-gray-500">Structural Integrity & AI Evolution</span>
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black mb-10 leading-[0.85] tracking-tighter uppercase italic max-w-5xl">
          {HERO_TAGLINE.main}
        </h1>
        
        <p className="text-xl md:text-3xl text-gray-500 max-w-3xl mb-20 leading-tight font-light italic border-l border-white/10 pl-10">
          "{HERO_TAGLINE.sub}"
        </p>

        <div className="flex flex-col sm:flex-row gap-12 items-center">
          <a href="#about" className="group flex items-center gap-6 text-xs font-black uppercase tracking-[0.3em] bg-white text-black px-12 py-6 hover:bg-gray-200 transition-all">
            Review Dossier <ChevronRight size={16} />
          </a>
          <div className="flex items-center gap-10 text-[10px] text-gray-600 font-bold uppercase tracking-[0.4em]">
            <span className="flex items-center gap-3"><Crosshair size={14} /> Lat: 52.22° N</span>
            <span className="flex items-center gap-3"><Layers size={14} /> 11K Meters</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="py-48 px-6 border-y border-white/5 relative bg-[#070707]">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-32 items-start">
      <div className="sticky top-40">
        <h2 className="text-white mono text-xs font-bold uppercase tracking-[0.6em] mb-16 flex items-center gap-6">
          <div className="w-10 h-[1px] bg-white/30" /> Personnel Profile: Rzepecki, P.
        </h2>
        <h3 className="text-7xl font-black tracking-tighter uppercase italic mb-12 leading-[0.8] text-white">
          The Proof <br/><span className="text-gray-800">of Detail.</span>
        </h3>
        {/* Gear Gate Visual Placeholder */}
        <div className="aspect-[4/5] w-full border border-white/5 p-4 relative grayscale hover:grayscale-0 transition-all duration-1000 group bg-[#0a0a0a]">
          <div className="w-full h-full border border-white/10 flex items-center justify-center relative overflow-hidden">
            <Settings size={600} strokeWidth={0.2} className="text-white/10 group-hover:text-white/20 transition-all duration-700 animate-spin-slow" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
          </div>
          <div className="absolute bottom-10 left-10 p-4 bg-black/90 border border-white/10 backdrop-blur-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-400">Ref ID: @PolishedEye_01</span>
          </div>
        </div>
      </div>

      <div className="pt-24 lg:pt-40 space-y-16">
        <div className="space-y-10 text-gray-400 text-xl leading-relaxed font-light italic border-l-2 border-white/10 pl-12">
          {ABOUT_STORY.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <div className="flex items-center gap-12 pt-12 border-t border-white/5">
          <a href="#" className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] hover:text-white transition-colors text-gray-500">
            <Linkedin size={18} /> LinkedIn
          </a>
          <a href="#" className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] hover:text-white transition-colors text-gray-500">
            <Camera size={18} /> Visual Log
          </a>
          <a href="mailto:contact@pawelrzepecki.com" className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] hover:text-white transition-colors text-gray-500">
            <Mail size={18} /> Comms
          </a>
        </div>
      </div>
    </div>
  </section>
);

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="group border border-white/5 p-16 hover:bg-white/[0.03] transition-all flex flex-col justify-between h-full relative overflow-hidden bg-[#050505]">
    <div className="absolute -top-16 -right-16 opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-700">
      <Settings size={300} strokeWidth={0.5} className="animate-spin-slow" />
    </div>
    
    <div className="relative z-10">
      <div className="flex justify-between items-start mb-20">
        <div className="w-16 h-16 border border-white/10 flex items-center justify-center group-hover:border-white transition-all duration-500">
          {project.title === "LU Teams" ? <Hexagon size={28} /> : project.title === "Travelstory" ? <Globe size={28} /> : <Camera size={28} />}
        </div>
        <span className="text-[9px] font-black tracking-[0.5em] text-gray-700 uppercase">
          {project.tag}
        </span>
      </div>
      <h4 className="text-5xl font-black mb-8 uppercase tracking-tighter italic text-white leading-none">{project.title}</h4>
      <p className="text-gray-500 mb-16 leading-tight font-light italic text-lg max-w-sm">
        "{project.description}"
      </p>
    </div>
    
    <a 
      href={project.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="inline-flex items-center gap-4 text-[11px] font-black text-white hover:text-gray-400 transition-colors tracking-[0.5em] uppercase border-b border-white/10 pb-2 w-fit"
    >
      Initialize Link <ArrowUpRight size={14} />
    </a>
  </div>
);

const Projects = () => (
  <section id="projects" className="py-48 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="mb-32 flex flex-col lg:flex-row items-end justify-between gap-10">
        <div className="max-w-2xl">
          <h2 className="text-gray-600 mono text-[10px] font-bold mb-6 uppercase tracking-[0.6em]">System Architecture</h2>
          <h3 className="text-8xl font-black uppercase tracking-tighter italic leading-[0.8] text-white">The <br/>Structures.</h3>
        </div>
        <p className="text-gray-600 text-sm uppercase tracking-[0.3em] font-bold lg:text-right italic max-w-xs">
          High-stakes projects requiring extreme attention to structural detail.
        </p>
      </div>
      <div className="grid lg:grid-cols-3 gap-1 bg-white/5 border border-white/5">
        {PROJECTS.map((p, i) => <ProjectCard key={i} project={p} />)}
      </div>
    </div>
  </section>
);

const ValuePropSection = () => (
  <section id="lu-teams" className="py-48 px-6 bg-white/[0.02] border-y border-white/5 relative">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-32 items-center">
        <div>
          <div className="inline-block px-4 py-1 border border-white/20 text-[9px] font-black uppercase tracking-[0.5em] mb-8 text-gray-400">Priority Project</div>
          <h3 className="text-7xl md:text-8xl font-black mb-12 uppercase tracking-tighter italic leading-[0.85] text-white">
            Organizational <br/><span className="text-gray-800">Instrumentation.</span>
          </h3>
          <p className="text-2xl text-gray-500 font-light italic leading-tight max-w-xl border-l-2 border-white/10 pl-10">
            "{LU_TEAMS_PITCH.description}"
          </p>
          <div className="mt-20 flex gap-8">
            <button className="px-14 py-7 bg-white text-black font-black uppercase tracking-[0.4em] text-[10px] hover:bg-gray-200 transition-all">Request Whitepaper</button>
            <button className="px-14 py-7 border border-white/10 hover:border-white font-black uppercase tracking-[0.4em] text-[10px] transition-all">Deploy Beta</button>
          </div>
        </div>

        <div className="space-y-16">
          {LU_TEAMS_PITCH.benefits.map((benefit, i) => (
            <div key={i} className="flex gap-10 group">
              <div className="shrink-0 w-16 h-16 border border-white/10 flex items-center justify-center group-hover:border-white transition-all duration-500 group-hover:scale-110">
                {benefit.icon}
              </div>
              <div>
                <h4 className="text-2xl font-black uppercase tracking-tight mb-4 text-white italic">{benefit.title}</h4>
                <p className="text-gray-500 text-base font-light italic leading-relaxed">"{benefit.description}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const SEOStrategy = () => (
  <section id="seo" className="py-48 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-40">
        <div className="lg:w-1/3">
          <h2 className="text-gray-600 mono text-[10px] font-bold mb-6 uppercase tracking-[0.6em]">Search Indexing</h2>
          <h3 className="text-7xl font-black mb-12 uppercase tracking-tighter italic leading-[0.8] text-white">Domain <br/>Strategy.</h3>
          <p className="text-gray-600 font-light italic leading-relaxed text-lg">
            A precise technical framework designed to anchor search authority at the intersection of Aerospace and AI.
          </p>
        </div>
        
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10 overflow-hidden">
          {SEO_STRATEGY.map((item, i) => (
            <div key={i} className="bg-[#050505] p-12 hover:bg-white/[0.04] transition-all border border-white/5 group">
              <span className="mono text-white text-sm font-bold block mb-4 tracking-tighter group-hover:text-cyan-500 transition-colors">{item.keyword}</span>
              <span className="text-[10px] text-gray-700 uppercase tracking-[0.3em] font-black leading-none">{item.reason}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-40 border-t border-white/5 px-6 bg-[#030303]">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-24">
      <div className="flex flex-col items-center lg:items-start">
        <span className="font-black tracking-tighter text-5xl italic uppercase text-white">Paweł Rzepecki</span>
        <span className="text-[10px] text-gray-700 mono uppercase tracking-[0.6em] mt-6 font-bold">Aerospace Technical Lead | Systems Architect</span>
      </div>
      <div className="flex gap-16 text-[11px] text-gray-600 uppercase tracking-[0.5em] font-black">
        <a href="#about" className="hover:text-white transition-colors">Foundation</a>
        <a href="#projects" className="hover:text-white transition-colors">Structures</a>
        <a href="#lu-teams" className="hover:text-white transition-colors">LU Teams</a>
      </div>
      <div className="text-center lg:text-right">
        <p className="text-[10px] text-gray-800 uppercase tracking-[0.4em] font-black mb-3">
          &copy; {new Date().getFullYear()} PAWELRZEPECKI.COM
        </p>
        <p className="text-[9px] text-gray-900 mono uppercase tracking-[0.3em] font-bold">
          High-Stakes Structural Integrity
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="bg-[#050505] text-white selection:bg-white selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <ValuePropSection />
        <SEOStrategy />
      </main>
      <Footer />
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 120s linear infinite;
        }
        html {
          scrollbar-color: #1a1a1a #050505;
          scrollbar-width: thin;
        }
      `}</style>
    </div>
  );
}
