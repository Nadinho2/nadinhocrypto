"use client";

import { motion } from "framer-motion";
import { skills } from "@/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-cyan text-sm font-bold tracking-widest uppercase mb-4">Expertise</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            My Technical <br />
            <span className="text-foreground/50">Stack & Skills.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, i) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-cyan/20 transition-all"
            >
              <h3 className="text-xl font-bold mb-6 text-cyan uppercase tracking-widest text-xs">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm font-medium hover:bg-cyan/10 hover:border-cyan/20 hover:text-cyan transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
