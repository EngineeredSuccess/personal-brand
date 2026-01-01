
import React from 'react';
import { Project, SEOKeyword } from './types';
import { Plane, Cpu, Users, BarChart, Globe, Camera, Shield, Zap, Activity, Crosshair, Hexagon } from 'lucide-react';

export const HERO_TAGLINE = {
  main: "Aerospace Rigor. AI Intelligence. Structural Integrity.",
  sub: "Engineering the world's most critical systems—from jet engine architectures to the high-performance dynamics of technical teams."
};

export const ABOUT_STORY = [
  "For over a decade, my career has been defined by the non-negotiable standards of Aerospace Engineering. As a Senior Technical Lead specializing in aircraft engine design and Finite Element Analysis (FEA), I have spent my life analyzing how physical structures behave under extreme stress. In the sky, integrity isn't a goal—it's the baseline.",
  "I realized that technical teams are also high-performance engines, yet they are often managed with 'intuition' rather than instrumentation. This insight led to LU Teams. I apply the same structural rigor used in jet engine design to human systems, analyzing 'synergy stress' and 'communication friction' to optimize organizational flow. I build AI products as digital structures, designed to withstand the high-G forces of rapid innovation.",
  "The 'Polished Eye' (@polishedEye) is the lens through which I observe this structural perfection. It is not a photography business, but a testament to a designer-conscious engineering mindset. Whether I am capturing the soul of a weathered industrial gear or architecting a neural network, my focus remains on the extreme attention to detail that separates a working system from a masterpiece."
];

export const PROJECTS: Project[] = [
  {
    title: "LU Teams",
    description: "Instrumentation for human systems. An AI platform that uses DiSC/Gallup metrics and predictive algorithms to diagnose and optimize technical team dynamics.",
    url: "https://luteams.com",
    tag: "Strategic Project / Priority"
  },
  {
    title: "Travelstory",
    description: "The architecture of memory. A visionary AI project that synthesizes raw travel data into high-fidelity narratives.",
    url: "https://travelstory.manus.space",
    tag: "Exploratory AI"
  },
  {
    title: "The Polished Eye",
    description: "The Seal of Precision. A visual exploration of mechanical form and industrial integrity, serving as the aesthetic foundation for all my technical work.",
    url: "https://instagram.com/polishedEye",
    tag: "Aesthetic Layer"
  }
];

export const LU_TEAMS_PITCH = {
  title: "Instrumentation for Engineering Teams.",
  description: "Moving beyond 'Soft HR' into high-fidelity organizational diagnostics. Optimize your human structures with engineering precision.",
  benefits: [
    {
      icon: <Activity className="w-6 h-6 text-white" />,
      title: "Diagnostic Rigor",
      description: "Map team interactions as flow dynamics. Identify communication friction coefficients before they cause system-wide delay."
    },
    {
      icon: <Crosshair className="w-6 h-6 text-white" />,
      title: "Structural Optimization",
      description: "Utilize AI-enhanced DiSC and Gallup data to engineer team compositions with high-stakes reliability and optimized output."
    },
    {
      icon: <Hexagon className="w-6 h-6 text-white" />,
      title: "Predictive Integrity",
      description: "Apply FEA-level analysis to your project roadmap. Forecast team fatigue and pivot before structural failure occurs."
    }
  ]
};

export const SEO_STRATEGY: SEOKeyword[] = [
  { keyword: "Aerospace Technical Lead", reason: "Foundational authority." },
  { keyword: "Aircraft Engine Structural Analysis", reason: "Specific high-stakes expertise." },
  { keyword: "AI for Engineering Team Dynamics", reason: "LU Teams strategic positioning." },
  { keyword: "FEA Specialist Senior Lead", reason: "Technical rigor validation." },
  { keyword: "Predictive Organizational Intelligence", reason: "Global leadership search." },
  { keyword: "Jet Engine Design Consultant", reason: "Core professional service." },
  { keyword: "Technical Leadership Optimization", reason: "Management-level targeting." },
  { keyword: "AI Product Architecture", reason: "Modern tech builder role." },
  { keyword: "Industrial Aesthetic Photography", reason: "Polished Eye brand alignment." },
  { keyword: "High-Stakes Engineering Management", reason: "Value proposition for executives." }
];
