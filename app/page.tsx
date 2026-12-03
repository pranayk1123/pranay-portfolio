"use client"; // Next.js madhe animations sathi he khup garjeche ahe

// src/app/page.tsx
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Script from 'next/script';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Mail, Phone, MapPin, Briefcase, GraduationCap, FileCheck, Code2, ExternalLink, ChevronRight, CircuitBoard, Sparkles, Trophy, Shield, Globe, Bug, Laptop, Database } from 'lucide-react';

// 1. Custom Icons 
const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.18-.35 6.5-1.56 6.5-7.14a5.8 5.8 0 0 0-1.6-3.8 5.36 5.36 0 0 0 .15-3.8s-1.3-.4-4 1.4a13.38 13.38 0 0 0-7 0c-2.7-1.8-4-1.4-4-1.4a5.36 5.36 0 0 0 .15 3.8A5.8 5.8 0 0 0 3 8.84c0 5.58 3.32 6.79 6.5 7.14a4.8 4.8 0 0 0-1 3.02v4" />
    <path d="M9 20c-5 1.5-5-2.5-7-3" />
  </svg>
);

// 2. Skills Data 
const skills = {
  "Programming": ["Java", "Python", "C", "C++", "JavaScript", "Go"],
  "Web Tech": ["HTML", "CSS", "Node.js", "Express.js", "React"],
  "Database": ["MySQL", "MongoDB"],
  "Tools & OS": ["GitHub", "Linux", "Power BI", "VS Code"],
};

// 3. Certifications Data (Future-Proof Logic with Credly Badge & Details)
const certificationsData = [
  {
    title: "Cisco Certified Network Associate (CCNA 200-301)",
    issuer: "Cisco",
    tag: "Global Certified",
    isGlobal: true,
    credlyBadgeId: "2a9c3465-8a9b-47c8-805f-79288830bcc2",
    ciscoId: "CSCO15352158",
    issueDate: "Dec 2, 2026",
    expiryDate: "Dec 2, 2029",
    description: "Globally recognized certification validating expertise in network fundamentals, IP connectivity, IP services, security fundamentals, and automation.",
    links: [
      { label: "Verify on Credly", url: "https://www.credly.com/badges/2a9c3465-8a9b-47c8-805f-79288830bcc2/public_url" },
      { label: "View Certificate", url: "/ccna-global-cert.pdf" }
    ]
  },
  {
    title: "CCNA (Cisco Certified Network Associate)",
    issuer: "NetTech India",
    tag: "Grade 'A'",
    isGlobal: false,
    description: "Completed the CCNA course with an 'A' grade, gaining hands-on expertise in network fundamentals, routing, switching, IP connectivity, and network security.",
    links: [
      { label: "CCNA Certificate", url: "/CCNA Certificate Pranay Kalekar.png" }
    ]
  },
  {
    title: "Core & Advance Java",
    issuer: "Asset Computer Education",
    tag: "Grade 'A'",
    isGlobal: false,
    description: "Secured an 'A' Grade in both Core and Advance Java. Built a strong foundation in Object-Oriented Programming (OOPs), Data Structures, Exception Handling, Polymorphism, and core programming constructs.",
    links: [
      { label: "Core Java Certificate", url: "/core-java.jpg" },
      { label: "Advanced Java Certificate", url: "/advance-java.jpg" }
    ]
  }
];

// 4. Common Animated Card Component
const Card = ({ children, className = '', aosDelay = 0, aosType = 'fade-up' }: { children: React.ReactNode, className?: string, aosDelay?: number, aosType?: string }) => (
  <div 
    className={`bg-zinc-900 border border-zinc-800/60 p-8 rounded-3xl shadow-lg shadow-black/30 hover:border-indigo-500/50 hover:shadow-[0_8px_40px_rgba(99,102,241,0.2)] transition-all duration-500 hover:-translate-y-1 group ${className}`}
    data-aos={aosType}
    data-aos-delay={aosDelay}
  >
    {children}
  </div>
);

export default function Home() {
  const info = {
    name: "Pranay Kalekar",
    title: "Cybersecurity Enthusiast & IT Graduate",
    email: "pranaykalekar1123@gmail.com",
    phone: "+91-8108802269",
    address: "Mumbai, Maharashtra",
    github: "https://github.com/pranayk1123",
    linkedin: "https://www.linkedin.com/in/pranay-kalekar-921850338"
  };

  // State for Mobile Hamburger Menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Initialize smooth scrolling animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true, // Animation ekdach hoil scroll kartana, jyamule te glitch honar nahi
      easing: 'ease-out-cubic',
    });
  }, []);

  // Close menu on scroll instead of blocking background scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobileMenuOpen]);

  return (
    <main className="min-h-screen bg-[#06080d] text-slate-300 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 overflow-hidden">
      
      {/* Credly Embed Script */}
      <Script src="https://cdn.credly.com/assets/utilities/embed.js" strategy="lazyOnload" />

      {/* --- FLOATING NAVBAR (Modern Asymmetric Pill on Mobile, Pill Center on Desktop) --- */}
      <nav className="fixed top-0 md:top-6 w-full z-[100] px-6 md:px-12 flex items-center justify-between md:justify-start h-20 md:h-auto bg-[#06080d]/90 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-b border-white/10 md:border-none transition-all">
        
        {/* LOGO - Left Side */}
        <div className="text-xl font-bold tracking-tight text-white flex items-center gap-2 z-[60] cursor-pointer hover:scale-105 transition-transform">
          <CircuitBoard size={24} className="text-indigo-500" />
          pranay<span className="text-indigo-500">.NetSec</span>
        </div>

        {/* MOBILE MENU BUTTON (Modern Asymmetric Pill Style) */}
        <button 
          className="md:hidden flex items-center gap-2 text-slate-300 hover:text-white z-[60] px-4 py-2 bg-zinc-900 border border-white/10 rounded-full transition-all active:scale-95"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          <span className="text-xs font-bold uppercase tracking-widest">{isMobileMenuOpen ? 'Close' : 'Menu'}</span>
          {isMobileMenuOpen ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="10" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line></svg>
          )}
        </button>

        {/* MOBILE DROPDOWN MENU */}
        <div className={`absolute top-24 left-6 right-6 bg-zinc-900/95 border border-white/10 rounded-3xl backdrop-blur-xl shadow-2xl z-50 flex flex-col items-center py-8 transition-all duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4 pointer-events-none'}`}>
          <div className="flex flex-col items-center gap-6 w-full px-6">
            {['About', 'Experience', 'Education', 'Skills'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xl font-medium text-slate-300 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
            <div className="w-12 h-px bg-white/10 my-2"></div>
            <a 
              href="/Resume1.pdf" 
              target="_blank" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-white hover:bg-zinc-200 text-[#06080d] px-8 py-3 rounded-full text-lg font-bold transition-all items-center gap-2 flex hover:scale-105"
            >
              Resume <ChevronRight size={20} />
            </a>
          </div>
        </div>

        {/* DESKTOP PILL - Absolute Center */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-zinc-900/80 backdrop-blur-xl border border-white/5 px-6 py-3 rounded-full items-center gap-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <div className="flex gap-6">
            {['About', 'Experience', 'Education', 'Skills'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>
          <a href="/Resume1.pdf" target="_blank" className="bg-white hover:bg-zinc-200 text-[#06080d] px-5 py-2 rounded-full text-sm font-bold transition-all items-center gap-2 flex hover:scale-105">
            Resume <ChevronRight size={16} />
          </a>
        </div>

      </nav>

      {/* --- 1. HERO SECTION --- */}
      <section className="relative pt-48 pb-20 md:pt-60 md:pb-32 px-6 flex flex-col items-center justify-center text-center overflow-visible min-h-screen">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-40"></div>
        <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] bg-indigo-600/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none"></div>

        <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center" data-aos="fade-up">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-indigo-400 text-sm font-medium mb-8 backdrop-blur-md shadow-lg shadow-black/50 hover:bg-zinc-800 transition-colors cursor-default">
            <Sparkles size={16} className="text-indigo-400 animate-pulse" />
              Securing digital experiences that matter
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-6 leading-[1.1] text-white">
            Hi, I'm <br className="md:hidden"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-500 to-purple-500 animate-pulse">
              Pranay Kalekar.
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-400 mb-10 max-w-3xl leading-relaxed">
            Passionate about building reliable IT infrastructures and exploring the fields of <span className="text-white font-medium">Cybersecurity, Networking</span> and <span className="text-white font-medium">and AI Data Center Technologies.</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center w-full sm:w-auto mb-16">
            <a href="#contact" className="w-full sm:w-auto bg-white text-[#06080d] px-10 py-4 rounded-full font-bold transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] flex items-center justify-center gap-2 text-lg">
              <Mail size={20} /> Let's Connect
            </a>
            <div className="flex items-center gap-4">
              <a href={info.github} target="_blank" rel="noreferrer" className="p-4 rounded-full bg-zinc-900 border border-zinc-800 text-white hover:bg-zinc-800 hover:border-indigo-500 transition-all hover:scale-110 shadow-lg shadow-black/50">
                <GithubIcon size={24} />
              </a>
              <a href={info.linkedin} target="_blank" rel="noreferrer" className="p-4 rounded-full bg-zinc-900 border border-zinc-800 text-white hover:bg-zinc-800 hover:border-indigo-500 transition-all hover:scale-110 shadow-lg shadow-black/50">
                <LinkedinIcon size={24} />
              </a>
            </div>
          </div>

          {/* Profile Image - Rotating Neon Border Effect (Fade/Pulse completely removed) */}
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center group hover:-translate-y-2 transition-transform duration-500">
            {/* Rotating Gradient Background */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-cyan-400 to-purple-600 animate-[spin_4s_linear_infinite] group-hover:animate-[spin_2s_linear_infinite]"></div>
            
            {/* Constant Outer Glow */}
            <div className="absolute inset-0 rounded-full bg-indigo-500/30 blur-xl group-hover:bg-indigo-400/50 group-hover:blur-2xl transition-all duration-500"></div>
            
            {/* Inner Image Container */}
            <div className="relative w-[calc(100%-8px)] h-[calc(100%-8px)] rounded-full overflow-hidden bg-zinc-950 z-10 border-[4px] border-[#06080d]">
              <Image 
                src="/profile.png" 
                alt="Pranay Shekhar Kalekar"
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-700" 
                priority 
                sizes="(max-width: 768px) 192px, 256px" 
              />
            </div>
          </div>

        </div>
      </section>

      {/* --- CONTENT SECTIONS --- */}
      <div className="max-w-6xl mx-auto px-6 pb-32 space-y-32 z-10 relative">

        {/* --- 2. ABOUT --- */}
        <section id="about" className="scroll-mt-32">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">About Me</h2>
            <div className="h-px bg-gradient-to-r from-indigo-500/50 to-transparent flex-1"></div>
          </div>
          <Card aosDelay={100}>
            <p className="text-xl text-slate-300 leading-relaxed font-light mb-6">
              I am an IT Graduate currently working as an <strong className="text-indigo-400 font-semibold">L1 Network Support Engineer at DOMACH Technologies (India) Pvt. Ltd.</strong>, <strong className="text-indigo-400 font-semibold">Client side Yotta Data Center</strong> with hands-on experience in <strong className="text-white font-medium">NVIDIA AI GPU Infrastructure</strong> at Yotta Data Center. My technical expertise includes computer networking, switch configuration, network connectivity validation, routing & switching, VLANs, subnetting, and network troubleshooting.
            </p>
            <p className="text-xl text-slate-300 leading-relaxed font-light">
              I have a strong foundation in <strong className="text-white font-medium">networking, cybersecurity, computer systems, software testing, and database management</strong>. I am passionate about exploring emerging technologies, strengthening my technical expertise, and contributing to reliable, secure, and efficient IT infrastructure.
            </p>
          </Card>
        </section>

        {/* --- 3. EXPERIENCE --- */}
        <section id="experience" className="scroll-mt-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Experience</h2>
            <div className="h-px bg-gradient-to-r from-blue-500/50 to-transparent flex-1"></div>
          </div>
          
          <div className="relative border-l-2 border-white/10 ml-4 md:ml-6 space-y-16">
            
            {/* UPDATED: L1 Network Support Engineer (Moved below Internship as requested) */}
            <div className="relative pl-10 md:pl-16 group" data-aos="fade-right">
              <div className="absolute w-6 h-6 bg-zinc-950 border-4 border-indigo-500 rounded-full -left-[14px] top-1 group-hover:scale-125 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.8)] transition-all duration-300"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-indigo-400 transition-colors">L1 Network Support Engineer</h3>
                  <div className="text-xl text-slate-400 mt-2 flex items-center gap-2">
                    <Briefcase size={20} className="text-indigo-500" /> Domach Technologies (I) Pvt. Ltd.
                  </div>
                  <div className="text-sm text-indigo-400 mt-1 font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full inline-block"></span> Client Location: Yotta Data Center
                  </div>
                </div>
                <div className="text-sm font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 px-4 py-2 rounded-full backdrop-blur-md w-fit">
                  Present
                </div>
              </div>
              
              <div className="bg-zinc-900 border border-white/5 hover:border-indigo-500/30 p-8 rounded-3xl backdrop-blur-md transition-all duration-500 hover:-translate-y-1 shadow-lg shadow-black/50 hover:shadow-[0_10px_40px_rgba(99,102,241,0.1)]">
                <ul className="space-y-4 text-lg text-slate-300 font-light">
                  <li className="flex gap-4">
                    <span className="text-indigo-500 mt-1">✦</span>
                    <span>Working on <strong className="text-white font-medium">NVIDIA AI GPU Infrastructure</strong>, handling NVIDIA network switch configuration, port validation, server connectivity validation, and network connectivity testing.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-indigo-500 mt-1">✦</span>
                    <span>Performing network switch installation, rack mounting, and connectivity setup, including <strong className="text-white font-medium">SFP, DAC, and UTP</strong> cable installation, testing, and port-level troubleshooting.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-indigo-500 mt-1">✦</span>
                    <span>Supporting data center network operations and troubleshooting, with hands-on exposure to <strong className="text-white font-medium">Routing & Switching, VLAN Configuration, Trunking, IP Addressing, Subnetting</strong>, and high-performance AI GPU networking.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* EXISTING: Back-end Developer Intern (Moved to Top as requested) */}
            <div className="relative pl-10 md:pl-16 group" data-aos="fade-right">
              <div className="absolute w-6 h-6 bg-zinc-950 border-4 border-indigo-500 rounded-full -left-[14px] top-1 group-hover:scale-125 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.8)] transition-all duration-300"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-indigo-400 transition-colors">Back-end Developer Intern</h3>
                  <div className="text-xl text-slate-400 mt-2 flex items-center gap-2">
                    <Briefcase size={20} className="text-indigo-500" /> Ervon Technology Pvt. Ltd.
                  </div>
                </div>
                <div className="text-sm font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 px-4 py-2 rounded-full backdrop-blur-md w-fit">
                  Jan 2026 – Mar 2026
                </div>
              </div>
              
              <div className="bg-zinc-900 border border-white/5 hover:border-indigo-500/30 p-8 rounded-3xl backdrop-blur-md transition-all duration-500 hover:-translate-y-1 shadow-lg shadow-black/50 hover:shadow-[0_10px_40px_rgba(99,102,241,0.1)]">
                <ul className="space-y-4 text-lg text-slate-300 mb-8 font-light">
                  <li className="flex gap-4">
                    <span className="text-indigo-500 mt-1">✦</span>
                    <span>Developed a robust travel platform using <strong className="text-white font-medium">Express.js</strong>, optimizing server-side logic and RESTful API integration.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-indigo-500 mt-1">✦</span>
                    <span>Managed full-stack synchronization to ensure seamless data flow between the UI and SQL databases.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-indigo-500 mt-1">✦</span>
                    <span>Optimized end-to-end workflows, including user authentication and booking processes.</span>
                  </li>
                </ul>
                
                <a href="https://travalling-website.vercel.app/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-black bg-indigo-400 hover:bg-indigo-300 transition-colors px-6 py-3 rounded-full hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:scale-105">
                  <ExternalLink size={18} /> View Live Project
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* --- NEW SECTION: ACHIEVEMENTS & HACKATHONS --- */}
        <section id="achievements" className="scroll-mt-32">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Achievements</h2>
            <div className="h-px bg-gradient-to-r from-purple-500/50 to-transparent flex-1"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Orbit Scope Hackathon */}
            <Card aosType="fade-right" aosDelay={0} className="flex flex-col h-full">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-yellow-500/10 rounded-2xl border border-yellow-500/20"><Trophy size={28} className="text-yellow-400" /></div>
                <h3 className="text-2xl font-bold text-white">1st Prize - Hackathon</h3>
              </div>
              <p className="text-indigo-400 font-semibold mb-3">Ruia College, Matunga (Techstorm 2025)</p>
              <div className="mb-4">
                <span className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs px-4 py-1.5 rounded-full font-mono">Project: .orbitScope</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed font-light flex-grow mb-8">
                Won 1st prize for building a live 3D satellite tracking web app. Using React, Tailwind CSS, and Three.js, our team created an interactive platform that visualizes real-time space data. A proud project completed within a strict 24-hour deadline!
              </p>
              <div className="flex flex-wrap gap-3 mt-auto">
                <a href="https://orbit-scope-hackathon-website.vercel.app/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-bold text-black bg-indigo-400 hover:bg-indigo-300 transition-colors px-5 py-2.5 rounded-full hover:scale-105">
                  <ExternalLink size={14} /> View Live Project
                </a>
                <a href="/hackathon-cert.jpg" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 bg-zinc-800 hover:bg-zinc-700 transition-colors px-5 py-2.5 rounded-full border border-zinc-700">
                  <FileCheck size={14} /> Certificate
                </a>
              </div>
            </Card>

            {/* Code Quest */}
            <Card aosType="fade-left" aosDelay={100} className="flex flex-col h-full">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-yellow-500/10 rounded-2xl border border-yellow-500/20"><Trophy size={28} className="text-yellow-400" /></div>
                <h3 className="text-2xl font-bold text-white">1st Prize - Code Quest</h3>
              </div>
              <p className="text-indigo-400 font-semibold mb-6">KC College, Churchgate (Fiestron 2025)</p>
              <p className="text-slate-400 text-sm leading-relaxed font-light flex-grow mb-8">
                Secured 1st place in a fast-paced competitive coding event. Showcased quick problem-solving, strong logical thinking, and the ability to write clean, efficient code under intense time pressure.
              </p>
              <div className="flex flex-wrap gap-3 mt-auto">
                <a href="/code-quest-cert.jpg" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 bg-zinc-800 hover:bg-zinc-700 transition-colors px-5 py-2.5 rounded-full border border-zinc-700">
                  <FileCheck size={14} /> View Certificate
                </a>
              </div>
            </Card>
          </div>
        </section>

        {/* --- 4. EDUCATION --- */}
        <section id="education" className="scroll-mt-32">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Education</h2>
            <div className="h-px bg-gradient-to-r from-cyan-500/50 to-transparent flex-1"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card aosDelay={100}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">B.Sc. Information Technology</h3>
                  <p className="text-xl text-slate-400 mt-2 flex items-center gap-2">
                    <GraduationCap size={20} className="text-indigo-500" /> Kirti College, Dadar
                  </p>
                </div>
                <div className="text-sm font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 px-4 py-2 rounded-full backdrop-blur-md w-fit">
                  Graduated
                </div>
              </div>
              <p className="text-slate-500 mt-6">Passed in <strong className="text-white">2026</strong> with a final <strong className="text-white text-xl">CGPA of 8.73</strong>.</p>
            </Card>

            <Card aosDelay={200} className="relative overflow-hidden group">
                <CircuitBoard size={120} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-900 opacity-30 group-hover:scale-110 transition-transform duration-700" />
                <h3 className="text-xl font-bold text-white mb-3">Key Focus Areas</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">Database Architecture, Operating Systems, Networking Fundamentals, & Web Security.</p>
                <a href="#skills" className="inline-flex items-center gap-2 text-xs font-bold text-indigo-400 hover:text-white transition-colors">
                    Explore Skills <ChevronRight size={14} />
                </a>
            </Card>
          </div>
        </section>

        {/* --- 5. TECHNICAL SKILLS --- */}
        <section id="skills" className="scroll-mt-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Tech Arsenal</h2>
            <div className="h-px bg-gradient-to-r from-blue-500/50 to-transparent flex-1"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items], index) => (
              <div key={category} className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-lg shadow-black/40 hover:border-indigo-500/30 transition-colors group" data-aos="fade-up" data-aos-delay={index * 100}>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <Code2 size={24} className="text-indigo-400 group-hover:rotate-12 transition-transform" /> {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {items.map(skill => (
                    <span key={skill} className="bg-zinc-950 border border-zinc-800 text-slate-300 text-base px-5 py-2.5 rounded-xl font-medium hover:bg-indigo-500/10 hover:border-indigo-400 hover:text-white transition-all cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- 6. CERTIFICATIONS & INTERESTS --- */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-gradient-to-br from-zinc-900 to-transparent border border-zinc-800 p-10 rounded-3xl relative overflow-hidden group hover:border-indigo-500/40 transition-colors flex flex-col h-full" data-aos="fade-right">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <div className="flex items-center gap-4 mb-8">
               <FileCheck size={28} className="text-indigo-400" />
               <h2 className="text-2xl font-bold text-white">Certifications</h2>
            </div>
            
            {/* DYNAMIC CERTIFICATIONS MAP (Future-Proof with Internal Scroll & Credly Badge) */}
            <div className="flex flex-col flex-grow overflow-y-auto max-h-[420px] pr-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-indigo-500/30 hover:[&::-webkit-scrollbar-thumb]:bg-indigo-500/50 [&::-webkit-scrollbar-thumb]:rounded-full transition-all">
              {certificationsData.map((cert, index) => (
                <div
                  key={index}
                  className={`${index !== certificationsData.length - 1 ? 'pb-8 mb-8 border-b border-white/10' : ''}`}
                >
                  <div className="flex flex-col sm:flex-row items-start gap-5 mb-4">
                    {/* Credly Live Embedded Badge */}
                    {cert.credlyBadgeId && (
                      <div className="shrink-0 bg-white rounded-2xl p-2 shadow-lg shadow-black/40 overflow-hidden">
                        <div
                          data-iframe-width="150"
                          data-iframe-height="270"
                          data-share-badge-id={cert.credlyBadgeId}
                          data-share-badge-host="https://www.credly.com"
                        ></div>
                      </div>
                    )}

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1.5 leading-snug">{cert.title}</h3>
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <p className="text-indigo-400 font-semibold text-sm">{cert.issuer}</p>
                        <span
                          className={`text-xs px-3 py-0.5 rounded-full font-bold border ${
                            cert.isGlobal
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                              : 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
                          }`}
                        >
                          {cert.tag}
                        </span>
                      </div>

                      {/* Cisco ID & Validity Dates */}
                      {cert.ciscoId && (
                        <div className="bg-zinc-950/70 border border-white/10 rounded-xl p-3 mb-4 text-xs space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-400">Cisco ID:</span>
                            <span className="text-white font-mono font-semibold">{cert.ciscoId}</span>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-400">Issued:</span>
                            <span className="text-slate-200">{cert.issueDate}</span>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-slate-400">Expires:</span>
                            <span className="text-emerald-400 font-medium">{cert.expiryDate}</span>
                          </div>
                        </div>
                      )}

                      <p className="text-slate-400 text-sm leading-relaxed font-light mb-5">
                        {cert.description}
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {cert.links.map((link, i) => (
                          <a
                            key={i}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center gap-2 text-xs font-bold transition-colors px-5 py-2.5 rounded-full border ${
                              cert.isGlobal && i === 0
                                ? 'bg-indigo-500 hover:bg-indigo-400 text-white border-indigo-400'
                                : 'text-slate-300 bg-zinc-800 hover:bg-zinc-700 border-zinc-700'
                            }`}
                          >
                            <FileCheck size={14} /> {link.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-zinc-900 to-transparent border border-zinc-800 p-10 rounded-3xl relative overflow-hidden group hover:border-blue-500/40 transition-colors flex flex-col h-full" data-aos="fade-left" data-aos-delay={100}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <div className="flex items-center gap-4 mb-8">
               <CircuitBoard size={28} className="text-blue-400" />
               <h2 className="text-2xl font-bold text-white">Areas of Interest</h2>
            </div>
            
            <div className="flex flex-col gap-4 flex-grow">
              {[
                { title: "Cybersecurity", desc: "Network Security & Ethical Hacking", icon: <Shield size={22} className="text-blue-400" /> },
                { title: "Networking", desc: "Routing, Switching & Protocols (CCNA)", icon: <Globe size={22} className="text-indigo-400" /> },
                { title: "Data Center Infrastructure", desc: "NVIDIA AI GPU Infrastructure, Network Switches & Connectivity", icon: <Bug size={22} className="text-purple-400" /> },
                { title: "System Administration", desc: "Linux Administration, Server Management & System Troubleshooting", icon: <Laptop size={22} className="text-cyan-400" /> },
                { title: "Network Operations", desc: "Switch Configuration, Network Monitoring & Troubleshooting", icon: <Database size={22} className="text-emerald-400" /> }
              ].map((item, index) => (
                <div key={index} className="group/item flex items-center gap-4 bg-zinc-950/50 border border-white/5 p-4 rounded-2xl hover:border-blue-500/30 hover:bg-blue-500/5 transition-all">
                  <div className="bg-white/5 p-3 rounded-xl group-hover/item:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base group-hover/item:text-blue-300 transition-colors">{item.title}</h4>
                    <p className="text-slate-400 text-xs mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </section>
      </div>

      {/* --- 7. FOOTER / CONTACT --- */}
      <footer id="contact" className="relative border-t border-white/5 bg-[#030408] pt-24 pb-12 overflow-hidden mt-20">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10" data-aos="fade-up">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">Let's build <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">secure networks.</span></h2>
          <p className="text-xl text-slate-400 mb-12 max-w-xl mx-auto">
            I'm currently seeking entry-level roles in Cybersecurity, Networking, and IT Infrastructure. Whether you have an opportunity or just want to chat, my inbox is always open!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 w-full sm:w-auto">
            <a href={`mailto:${info.email}`} className="flex items-center gap-3 text-white font-bold bg-white/5 border border-white/10 px-8 py-4 rounded-full hover:bg-white/10 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all w-full sm:w-auto text-lg">
              <Mail size={20} className="text-indigo-400"/> Email Me
            </a>
            <a href={`tel:${info.phone}`} className="flex items-center gap-3 text-white font-bold bg-white/5 border border-white/10 px-8 py-4 rounded-full hover:bg-white/10 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all w-full sm:w-auto text-lg">
              <Phone size={20} className="text-indigo-400"/> Call Me
            </a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 mb-20 text-slate-400 font-medium">
            <a href={info.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
               <LinkedinIcon size={24} /> LinkedIn
            </a>
            <a href={info.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
               <GithubIcon size={24} /> GitHub
            </a>
             <div className="flex items-center gap-2"><MapPin size={24} /> {info.address}</div>
          </div>
          
          <div className="text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8">
            <div className="text-center md:text-left">
              <p>© {new Date().getFullYear()} Pranay Kalekar. root@localhost:~$ logout</p>
              <p className="text-xs text-slate-500 mt-1">All rights reserved.</p>
            </div>
            <p className="flex items-center gap-2">Built with <span className="text-white font-bold">Next.js</span> & <span className="text-blue-400 font-bold">Tailwind</span></p>
          </div>
        </div>
      </footer>
    </main>
  );
}