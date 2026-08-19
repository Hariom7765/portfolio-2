import React from 'react';
import { GraduationCap, MapPin, Calendar, CheckCircle2, Award } from 'lucide-react';
import { educationData, achievementsData } from '../data/portfolio';

const Education = () => {
  return (
    <section id="education" className="py-24 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            My <span className="text-gradient">Education</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Details about my academic institution and ongoing studies.
          </p>
        </div>

        {/* Education Timeline / Cards Container */}
        <div className="max-w-3xl mx-auto space-y-8">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 relative shadow-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wide">
                    <GraduationCap className="w-4 h-4" />
                    <span>{edu.degree}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-100">
                    {edu.college}
                  </h3>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs font-medium text-slate-400">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{edu.status}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              {/* Key Highlights */}
              {edu.highlights && edu.highlights.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Key Focus & Activities
                  </h4>
                  <ul className="space-y-2.5">
                    {edu.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Optional Achievements Section - ONLY render if achievements exist */}
        {achievementsData && achievementsData.length > 0 && (
          <div className="mt-20 max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Recognitions</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-100">
                Achievements & Certifications
              </h3>
            </div>

            <div className="grid gap-4">
              {achievementsData.map((ach, idx) => (
                <div
                  key={idx}
                  className="glass-card p-5 rounded-xl border border-slate-800/80 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-100">{ach.title}</h4>
                      <p className="text-xs text-slate-400">{ach.issuer}</p>
                    </div>
                  </div>
                  {ach.date && (
                    <span className="text-xs font-mono text-slate-500">{ach.date}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Education;
