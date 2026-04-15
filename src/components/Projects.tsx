"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data";
import { cn } from "@/lib/utils";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-background relative">
      <div className="absolute top-1/2 left-0 w-full h-1/2 bg-cyan/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-cyan text-sm font-bold tracking-widest uppercase mb-4 text-center">Featured Work</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-center">
            My Projects <br />
            <span className="text-foreground/50">on the Blockchain.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden bg-white/[0.03] border border-white/5 hover:border-cyan/30 transition-all p-8 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan/20 to-purple/20 flex items-center justify-center text-cyan font-bold text-xl">
                  {project.title.charAt(0)}
                </div>
                <div className="flex gap-3">
                  {project.githubLink && (
                    <Link
                      href={project.githubLink}
                      className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-foreground/50 hover:text-cyan"
                    >
                      <Github size={20} />
                    </Link>
                  )}
                  {project.liveLink && (
                    <Link
                      href={project.liveLink}
                      className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-foreground/50 hover:text-cyan"
                    >
                      <ExternalLink size={20} />
                    </Link>
                  )}
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan transition-colors">
                {project.title}
              </h3>
              
              <p className="text-foreground/60 mb-8 leading-relaxed text-sm flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-md bg-white/5 border border-white/5 text-[10px] font-mono text-foreground/50 uppercase tracking-widest"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto">
                {project.liveLink ? (
                  <Link
                    href={project.liveLink}
                    className="inline-flex items-center gap-2 text-sm font-bold text-cyan hover:gap-3 transition-all"
                  >
                    Visit Live Project <ArrowUpRight size={16} />
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-foreground/30 cursor-not-allowed">
                    Coming Soon
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
