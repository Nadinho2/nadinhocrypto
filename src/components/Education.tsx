"use client";

import { motion } from "framer-motion";
import { education } from "@/data";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 md:px-12 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-cyan text-sm font-bold tracking-widest uppercase mb-4 text-center">Background</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-center">
            Education & <br />
            <span className="text-foreground/50">Certifications.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree + edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-10 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-cyan/20 transition-all text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-cyan/10 flex items-center justify-center text-cyan mx-auto mb-8">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3 uppercase tracking-tight leading-tight">
                {edu.degree}
              </h3>
              <p className="text-foreground font-semibold mb-2">
                {edu.institution}
              </p>
              <p className="text-foreground/50 text-sm mb-6">
                {edu.location}
              </p>
              <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/5 text-xs font-mono tracking-widest uppercase text-cyan font-bold">
                {edu.period}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
