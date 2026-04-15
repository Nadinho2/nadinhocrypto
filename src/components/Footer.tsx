import Link from "next/link";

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
            Full Stack Web3 Developer & Instructor <br />
            Based in Lagos, Nigeria.
          </p>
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
