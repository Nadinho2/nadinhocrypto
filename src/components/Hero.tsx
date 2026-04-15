"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Github, Twitter, Linkedin } from "lucide-react";
import { personalInfo } from "@/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan/20 blur-[100px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple/20 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative block lg:hidden w-full max-w-[300px] mx-auto mb-8"
        >
          <div className="relative aspect-square">
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan/20 to-purple/20 rounded-full rotate-6" />
            
            {/* Image Container */}
            <div className="relative z-10 w-full h-full overflow-hidden rounded-full border-2 border-cyan/30">
              <Image
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>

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
            I'm <span className="text-foreground font-semibold">{personalInfo.name}</span>, a {personalInfo.location.split(',')[0]}-based developer and instructor specializing in building clean, minimalist, and production-ready Web3 applications.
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
              {personalInfo.socials.map((social) => {
                const Icon = social.icon === "Github" ? Github : social.icon === "Twitter" ? Twitter : Linkedin;
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full border border-white/10 hover:border-cyan/50 hover:text-cyan transition-all"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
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
          <div className="relative w-full aspect-square max-w-[500px] ml-auto">
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan/20 to-purple/20 rounded-3xl rotate-6" />
            <div className="absolute inset-0 border border-white/10 rounded-3xl -rotate-3 backdrop-blur-sm" />
            
            {/* Image Container */}
            <div className="relative z-10 w-full h-full overflow-hidden rounded-3xl border border-white/10 group">
              <Image
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <div>
                  <div className="text-xl font-bold text-white">{personalInfo.name}</div>
                  <div className="text-sm text-cyan">{personalInfo.role}</div>
                </div>
              </div>
            </div>

            {/* Floating tech tags */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-background/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl animate-bounce-slow">
              <div className="flex gap-3">
                {["Solidity", "Next.js", "Starknet"].map((tag) => (
                  <span key={tag} className="text-xs font-mono text-cyan bg-cyan/10 px-2 py-1 rounded">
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
