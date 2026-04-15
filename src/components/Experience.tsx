"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 bg-background relative">
      <div className="absolute bottom-0 right-0 w-full h-1/2 bg-purple/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-cyan text-sm font-bold tracking-widest uppercase mb-4 text-center">Journey</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-center">
            Experience & <br />
            <span className="text-foreground/50">Teaching Work.</span>
          </h2>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role + exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden bg-white/[0.03] border border-white/5 hover:border-cyan/30 transition-all p-10 flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan/20 to-purple/20 flex items-center justify-center text-cyan shrink-0">
                <Briefcase size={32} />
              </div>

              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold group-hover:text-cyan transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-foreground/50 font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <div className="px-4 py-2 rounded-full bg-white/5 border border-white/5 text-xs font-mono tracking-widest uppercase text-cyan font-bold">
                    {exp.period}
                  </div>
                </div>
                
                <ul className="space-y-4 text-foreground/70 leading-relaxed text-lg">
                  {exp.description.map((item, j) => (
                    <li key={j} className="flex gap-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0 mt-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
