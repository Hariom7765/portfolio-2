import React, { useState } from 'react';
import { ArrowRight, Download, Mail, Sparkles, MapPin, GraduationCap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo } from '../data/portfolio';
import ResumeModal from './ResumeModal';

const Hero = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      <section id="hero" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-radial-glow">
        {/* Background Decorative Lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-80 h-80 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Main Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wide shadow-sm hover:border-cyan-400 transition-colors cursor-default">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                Available for Internships & Projects
              </div>

              {/* Title & Name */}
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-medium text-slate-300">
                  Hi, I'm <span className="text-slate-100 font-semibold">{personalInfo.name}</span> 👋
                </h2>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 leading-tight">
                  <span className="text-gradient">{personalInfo.role}</span>
                </h1>
              </div>

              {/* Location & College info */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-cyan-400" />
                  <span>{personalInfo.college}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>

              {/* Bio */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {personalInfo.shortBio}
              </p>

              {/* Interactive CTA Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.03] active:scale-95 transition-all duration-200"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card text-slate-200 hover:text-white font-semibold text-sm hover:bg-slate-800/80 border border-slate-700/80 hover:border-cyan-500/40 hover:scale-[1.03] active:scale-95 transition-all duration-200 shadow-md"
                >
                  <Download className="w-4 h-4 text-cyan-400" />
                  <span>Download Resume</span>
                </button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card text-slate-200 hover:text-white font-semibold text-sm hover:bg-slate-800/80 border border-slate-700/80 hover:border-indigo-500/40 hover:scale-[1.03] active:scale-95 transition-all duration-200 shadow-md"
                >
                  <Mail className="w-4 h-4 text-indigo-400" />
                  <span>Contact Me</span>
                </a>
              </div>

              {/* Social Links */}
              <div className="pt-4 flex items-center gap-4">
                <span className="text-xs uppercase tracking-wider font-bold text-slate-500">Connect with me:</span>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-lg bg-slate-900/80 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 hover:scale-110 active:scale-90 border border-slate-800 transition-all duration-200"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-lg bg-slate-900/80 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 hover:scale-110 active:scale-90 border border-slate-800 transition-all duration-200"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Right Visual Developer Code Preview */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl glass-card p-6 border border-slate-800/80 shadow-2xl shadow-cyan-500/5">
                
                {/* Card Top Window Controls */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="text-xs font-mono text-slate-400 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>developer.js</span>
                  </div>
                </div>

                {/* Visual Snippet */}
                <pre className="text-xs sm:text-sm font-mono leading-relaxed text-slate-300 overflow-x-auto">
                  <code>
                    <span className="text-purple-400">const</span> <span className="text-cyan-300">developer</span> = &#123;<br/>
                    &nbsp;&nbsp;name: <span className="text-emerald-400">"{personalInfo.name}"</span>,<br/>
                    &nbsp;&nbsp;role: <span className="text-emerald-400">"Frontend Developer"</span>,<br/>
                    &nbsp;&nbsp;college: <span className="text-emerald-400">"SVIET"</span>,<br/>
                    &nbsp;&nbsp;location: <span className="text-emerald-400">"{personalInfo.location}"</span>,<br/>
                    &nbsp;&nbsp;skills: [<span className="text-cyan-300">"React"</span>, <span className="text-cyan-300">"Tailwind CSS"</span>, <span className="text-cyan-300">"JS"</span>],<br/>
                    &nbsp;&nbsp;passion: <span className="text-emerald-400">"Crafting modern UIs"</span><br/>
                    &#125;;
                  </code>
                </pre>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    Vite + React Active
                  </span>
                  <span className="text-cyan-400 font-semibold">100% Client-Side</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Resume Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
};

export default Hero;
