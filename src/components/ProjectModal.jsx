import React, { useState } from 'react';
import { X, ExternalLink, Code2, Layers, CheckCircle2, Play } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">{project.title}</h3>
              <p className="text-xs text-cyan-400 font-mono">Interactive Project Details</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950/30 px-6 gap-4">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === 'overview'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Overview & Features
          </button>
          <button
            onClick={() => setActiveTab('demo')}
            className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === 'demo'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Live Simulator
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300">
          
          {activeTab === 'overview' ? (
            <div className="space-y-6">
              {/* Project Image Banner */}
              <div className="relative h-56 rounded-xl overflow-hidden border border-slate-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-slate-900/90 text-cyan-300 text-xs font-mono font-medium border border-slate-700">
                    Frontend Application
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Project Summary</h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Key Highlights</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-950/50 border border-slate-800 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Responsive Mobile-First UI Layout</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-950/50 border border-slate-800 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Client-side State Management</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-950/50 border border-slate-800 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>Tailwind CSS Styling & Micro-interactions</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-950/50 border border-slate-800 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>Reusable React Component Architecture</span>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-md bg-slate-950 border border-slate-800 text-cyan-300 font-mono text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Live Simulator Tab */
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-4">
                <div className="inline-flex p-3 rounded-full bg-cyan-500/10 text-cyan-400">
                  <Play className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-100">{project.title} Preview</h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
                    Interactive simulation of client-side functionality. All components run smoothly in React without external servers.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 text-left font-mono text-xs text-slate-300 space-y-2">
                  <p className="text-emerald-400">✔ Loaded component state</p>
                  <p className="text-cyan-300">✔ CSS animations initialized</p>
                  <p className="text-slate-400">// Status: Ready for interaction</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer Links */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all active:scale-95"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub Repository</span>
          </a>
          <button
            onClick={() => alert(`Launching live demo for ${project.title}!`)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold shadow-md transition-all active:scale-95"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Launch Live Preview</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProjectModal;
