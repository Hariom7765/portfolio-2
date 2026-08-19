import React, { useState } from 'react';
import { X, Download, Printer, Copy, Check, GraduationCap, MapPin, Mail, Briefcase } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo, aboutData, skillsData, educationData } from '../data/portfolio';

const ResumeModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleDownloadTxt = () => {
    const textContent = `
==================================================
${personalInfo.name.toUpperCase()} - RESUME
${personalInfo.role}
==================================================

Contact Information:
- Email: ${personalInfo.email}
- Location: ${personalInfo.location}
- College: ${personalInfo.college}
- GitHub: ${personalInfo.github}
- LinkedIn: ${personalInfo.linkedin}

--------------------------------------------------
SUMMARY
--------------------------------------------------
${aboutData.whoIAm} ${aboutData.studying}

--------------------------------------------------
EDUCATION
--------------------------------------------------
${educationData.map(e => `${e.degree} - ${e.college} (${e.location}) [${e.status}]`).join('\n')}

--------------------------------------------------
SKILLS
--------------------------------------------------
${skillsData.map(group => `${group.category}: ${group.skills.map(s => s.name).join(', ')}`).join('\n')}

--------------------------------------------------
CAREER GOALS
--------------------------------------------------
${aboutData.careerGoals}
==================================================
    `.trim();

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${personalInfo.name.replace(/\s+/g, '_')}_Resume.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    const text = `${personalInfo.name} | ${personalInfo.role}\nEmail: ${personalInfo.email}\nCollege: ${personalInfo.college}\nGitHub: ${personalInfo.github}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">{personalInfo.name} - Resume Preview</h3>
              <p className="text-xs text-slate-400">{personalInfo.role}</p>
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

        {/* Modal Content / Printable Resume Card */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300 text-sm">
          
          {/* Top Banner */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xl font-extrabold text-slate-100">{personalInfo.name}</h4>
              <span className="px-2.5 py-1 rounded-md bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                Student Developer
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400 pt-1">
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                <span>{personalInfo.college}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>{personalInfo.email}</span>
              </div>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="space-y-2">
            <h5 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Professional Summary</h5>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded-lg border border-slate-800/50">
              {aboutData.whoIAm} {aboutData.studying} {aboutData.technicalInterests}
            </p>
          </div>

          {/* Key Skills */}
          <div className="space-y-2">
            <h5 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Technical Skills</h5>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {skillsData.map((group) => (
                <div key={group.category} className="p-3 rounded-lg bg-slate-950/40 border border-slate-800/50 space-y-1">
                  <h6 className="text-xs font-bold text-cyan-400">{group.category}</h6>
                  <p className="text-xs text-slate-300">
                    {group.skills.map(s => s.name).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h5 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Education</h5>
            {educationData.map((edu, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-950/40 border border-slate-800/50 space-y-1">
                <div className="flex justify-between items-center text-xs font-bold text-slate-200">
                  <span>{edu.college}</span>
                  <span className="text-cyan-400">{edu.status}</span>
                </div>
                <p className="text-xs text-slate-400">{edu.degree} - {edu.location}</p>
              </div>
            ))}
          </div>

        </div>

        {/* Action Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all active:scale-95"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Summary!' : 'Copy Summary'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all active:scale-95"
            >
              <Printer className="w-4 h-4 text-indigo-400" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold shadow-md transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download Text Resume</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResumeModal;
