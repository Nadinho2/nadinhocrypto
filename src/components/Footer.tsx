import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";
import { personalInfo } from "@/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 md:px-12 bg-background border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tighter hover:opacity-80 transition-opacity"
          >
            NADINHO<span className="text-cyan">.</span>
          </Link>
          <p className="text-sm text-foreground/40 text-center md:text-left">
            {personalInfo.role} <br />
            Based in {personalInfo.location}.
          </p>
          <div className="flex items-center gap-4 mt-4">
            {personalInfo.socials.map((social) => {
              const Icon = social.icon === "Github" ? Github : social.icon === "Twitter" ? Twitter : Linkedin;
              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-cyan/50 hover:text-cyan transition-all"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-8">
          <Link href="#about" className="text-sm text-foreground/60 hover:text-cyan transition-colors">About</Link>
          <Link href="#projects" className="text-sm text-foreground/60 hover:text-cyan transition-colors">Projects</Link>
          <Link href="#experience" className="text-sm text-foreground/60 hover:text-cyan transition-colors">Experience</Link>
          <Link href="#contact" className="text-sm text-foreground/60 hover:text-cyan transition-colors">Contact</Link>
        </div>

        <div className="text-sm text-foreground/30 font-mono tracking-widest uppercase">
          © {currentYear} ALL RIGHTS RESERVED
        </div>
      </div>
    </footer>
  );
}
