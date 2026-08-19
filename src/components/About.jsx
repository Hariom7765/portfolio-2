import React from 'react';
import { User, BookOpen, Cpu, Sparkles, Code2, Target, GraduationCap, MapPin } from 'lucide-react';
import { personalInfo, aboutData } from '../data/portfolio';

const About = () => {
  return (
    <section id="about" className="py-24 relative bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>Get to know me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A short professional overview based on my current studies and technical journey.
          </p>
        </div>

        {/* Content Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Who I Am */}
          <div className="glass-card glass-card-hover p-6 rounded-2xl space-y-4">
            <div className="p-3 w-fit rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <User className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Who I Am</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {aboutData.whoIAm}
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-cyan-400">
              <MapPin className="w-4 h-4" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Card 2: Education & Studies */}
          <div className="glass-card glass-card-hover p-6 rounded-2xl space-y-4">
            <div className="p-3 w-fit rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">What I'm Studying</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {aboutData.studying}
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-indigo-400">
              <GraduationCap className="w-4 h-4" />
              <span>SVIET, Rajpura, Punjab</span>
            </div>
          </div>

          {/* Card 3: Technical Interests */}
          <div className="glass-card glass-card-hover p-6 rounded-2xl space-y-4">
            <div className="p-3 w-fit rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Technical Interests</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {aboutData.technicalInterests}
            </p>
          </div>

          {/* Card 4: Currently Learning */}
          <div className="glass-card glass-card-hover p-6 rounded-2xl space-y-4">
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Currently Learning</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {aboutData.currentlyLearning}
            </p>
          </div>

          {/* Card 5: Projects I Build */}
          <div className="glass-card glass-card-hover p-6 rounded-2xl space-y-4">
            <div className="p-3 w-fit rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Projects I Build</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {aboutData.projectTypes}
            </p>
          </div>

          {/* Card 6: Career Goals */}
          <div className="glass-card glass-card-hover p-6 rounded-2xl space-y-4">
            <div className="p-3 w-fit rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Career Goals</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {aboutData.careerGoals}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
