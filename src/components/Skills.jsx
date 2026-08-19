import React, { useState } from 'react';
import {
  Wrench,
  Code2,
  Terminal,
  FileCode,
  Cpu,
  Layout,
  Palette,
  Atom,
  Wind,
  GitBranch,
  Monitor,
  CheckCircle,
} from 'lucide-react';
import { GithubIcon, FigmaIcon } from './BrandIcons';
import { skillsData } from '../data/portfolio';

const iconMap = {
  Code2: <Code2 className="w-5 h-5 text-amber-400" />,
  Terminal: <Terminal className="w-5 h-5 text-emerald-400" />,
  FileCode: <FileCode className="w-5 h-5 text-red-400" />,
  Cpu: <Cpu className="w-5 h-5 text-blue-400" />,
  Layout: <Layout className="w-5 h-5 text-orange-400" />,
  Palette: <Palette className="w-5 h-5 text-sky-400" />,
  Atom: <Atom className="w-5 h-5 text-cyan-400" />,
  Wind: <Wind className="w-5 h-5 text-teal-400" />,
  GitBranch: <GitBranch className="w-5 h-5 text-orange-500" />,
  Github: <GithubIcon className="w-5 h-5 text-slate-200" />,
  Monitor: <Monitor className="w-5 h-5 text-blue-500" />,
  Figma: <FigmaIcon className="w-5 h-5 text-purple-400" />,
};

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  const handleSkillClick = (skill) => {
    setActiveSkill(skill.name === activeSkill?.name ? null : skill);
  };

  return (
    <section id="skills" className="py-24 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            <span>Technical Toolkit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Click on any skill to explore proficiency level and details.
          </p>
        </div>

        {/* Active Skill Banner */}
        {activeSkill && (
          <div className="max-w-xl mx-auto mb-8 p-4 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-slate-100 text-center animate-fadeIn shadow-lg flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-cyan-400 shrink-0" />
              <div className="text-left">
                <h4 className="text-sm font-bold text-cyan-300">{activeSkill.name}</h4>
                <p className="text-xs text-slate-300">Proficiency: <span className="font-semibold text-slate-100">{activeSkill.level}</span></p>
              </div>
            </div>
            <button
              onClick={() => setActiveSkill(null)}
              className="text-xs px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Skill Category Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillsData.map((group, idx) => (
            <div
              key={group.category}
              className="glass-card p-6 rounded-2xl border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 shadow-xl"
            >
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-800">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-cyan-400">
                  {idx === 0 && <Code2 className="w-5 h-5" />}
                  {idx === 1 && <Atom className="w-5 h-5" />}
                  {idx === 2 && <Wrench className="w-5 h-5" />}
                </div>
                <h3 className="text-xl font-bold text-slate-100">{group.category}</h3>
              </div>

              {/* Skills List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {group.skills.map((skill) => {
                  const isSelected = activeSkill?.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      onClick={() => handleSkillClick(skill)}
                      className={`flex items-center gap-3 p-3 rounded-xl text-left border transition-all duration-200 group active:scale-95 ${
                        isSelected
                          ? 'bg-cyan-950/90 border-cyan-500/80 text-cyan-200 shadow-md shadow-cyan-500/10'
                          : 'bg-slate-900/60 border-slate-800/60 hover:bg-slate-800/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 group-hover:scale-110 transition-transform">
                        {iconMap[skill.icon] || <Code2 className="w-5 h-5 text-cyan-400" />}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                          {skill.name}
                        </h4>
                        <span className="text-[11px] font-medium text-slate-400">
                          {skill.level}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
