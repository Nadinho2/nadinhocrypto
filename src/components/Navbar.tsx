"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Github, Twitter, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/data";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12 py-4",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="text-xl md:text-2xl font-bold tracking-tighter hover:opacity-80 transition-opacity flex-shrink-0"
        >
          NADINHO<span className="text-cyan">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-foreground/70 hover:text-cyan transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-4 border-l border-white/10 pl-8 ml-2">
            {personalInfo.socials.map((social) => {
              const Icon = social.icon === "Github" ? Github : social.icon === "Twitter" ? Twitter : Linkedin;
              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/50 hover:text-cyan transition-colors"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
          <Link
            href="#contact"
            className="px-5 py-2 rounded-full bg-cyan text-background font-semibold text-sm hover:opacity-90 transition-all"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-white/10 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-foreground/70 hover:text-cyan"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-6 py-4 border-t border-white/10 mt-2">
            {personalInfo.socials.map((social) => {
              const Icon = social.icon === "Github" ? Github : social.icon === "Twitter" ? Twitter : Linkedin;
              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/50 hover:text-cyan transition-colors"
                >
                  <Icon size={24} />
                </a>
              );
            })}
          </div>
          <Link
            href="#contact"
            className="w-full py-3 rounded-lg bg-cyan text-background font-semibold text-center mt-2"
            onClick={() => setIsOpen(false)}
          >
            Hire Me
          </Link>
        </div>
      )}
    </nav>
  );
}
