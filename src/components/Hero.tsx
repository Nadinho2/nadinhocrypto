"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Github, Twitter, Linkedin, ExternalLink } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan/20 blur-[100px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple/20 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan"></span>
            </span>
            Available for New Projects
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Full Stack <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-purple">
              Web3 Developer
            </span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/70 mb-8 max-w-lg leading-relaxed">
            I'm <span className="text-foreground font-semibold">Nadinho</span>, a Lagos-based developer and instructor specializing in building clean, minimalist, and production-ready Web3 applications.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <Link
              href="#projects"
              className="px-8 py-4 rounded-full bg-foreground text-background font-bold text-lg hover:opacity-90 transition-all flex items-center gap-2 group"
            >
              View My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <div className="flex items-center gap-4 ml-2">
              <Link href="https://github.com" className="p-3 rounded-full border border-white/10 hover:border-cyan/50 hover:text-cyan transition-all">
                <Github size={20} />
              </Link>
              <Link href="https://twitter.com" className="p-3 rounded-full border border-white/10 hover:border-cyan/50 hover:text-cyan transition-all">
                <Twitter size={20} />
              </Link>
              <Link href="https://linkedin.com" className="p-3 rounded-full border border-white/10 hover:border-cyan/50 hover:text-cyan transition-all">
                <Linkedin size={20} />
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-8 border-t border-white/5 pt-12">
            <div>
              <div className="text-3xl font-bold">5+</div>
              <div className="text-sm text-foreground/50">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold">20+</div>
              <div className="text-sm text-foreground/50">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold">100+</div>
              <div className="text-sm text-foreground/50">Students Taught</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="aspect-square relative flex items-center justify-center">
            {/* Abstract Design Elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan/20 to-purple/20 rounded-3xl rotate-6 animate-pulse" />
            <div className="absolute inset-0 bg-gradient-to-bl from-cyan/10 to-purple/10 rounded-3xl -rotate-3 backdrop-blur-3xl border border-white/10" />
            
            <div className="z-10 text-center p-8">
              <div className="text-6xl mb-4 font-mono font-bold text-cyan">{"{...}"}</div>
              <div className="text-xl font-medium tracking-widest text-foreground/80">BUILDING THE FUTURE</div>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {["Solidity", "Next.js", "Starknet", "Rust"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
