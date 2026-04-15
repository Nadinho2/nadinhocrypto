"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Users, Code2 } from "lucide-react";
import { personalInfo } from "@/data";

const stats = [
  { icon: Code2, label: "Full Stack Development", description: "Building complex Web3 and Web2 apps from scratch." },
  { icon: Users, label: "Teaching & Mentorship", description: "Founded UltimaSpark and First Sons Academy to train developers." },
  { icon: Briefcase, label: "Production-Ready", description: "Focus on clean, minimalist, and efficient codebases." },
  { icon: GraduationCap, label: "B.Sc. IT Graduate", description: "Modibbo Adama University of Technology Yola (2018)." },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="text-cyan text-sm font-bold tracking-widest uppercase mb-4">About Me</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              A Web3 Developer <br />
              <span className="text-foreground/50">on a Mission.</span>
            </h2>
            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <p>
                Based in {personalInfo.location}, I am a passionate {personalInfo.role} with a mission to simplify the complexities of blockchain technology.
              </p>
              <p>
                My journey began with a Bachelor's degree in Information Technology from Modibbo Adama University of Technology Yola. Since then, I've dedicated myself to building minimalist, high-performance decentralized applications that solve real-world problems.
              </p>
              <p>
                Beyond coding, I'm the founder of <span className="text-cyan font-semibold">UltimaSpark Academy</span> and <span className="text-cyan font-semibold">First Sons Academy</span>, where I teach the next generation of developers how to build for the decentralized web.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-cyan/20 transition-all hover:translate-y-[-4px]"
              >
                <div className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center text-cyan mb-6">
                  <stat.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{stat.label}</h3>
                <p className="text-sm text-foreground/50 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
