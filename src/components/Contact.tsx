"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, MapPin, Linkedin, Twitter, Github } from "lucide-react";
import { personalInfo } from "@/data";

export default function Contact() {
  const contactEmail = "verifiednadinho@gmail.com";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const body = [
      `Name: ${name}`.trim(),
      `Email: ${email}`.trim(),
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject || "Portfolio Contact"
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-background relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan/10 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-cyan text-sm font-bold tracking-widest uppercase mb-4">Get In Touch</div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Let's build <br />
              <span className="text-foreground/50">the future.</span>
            </h2>
            <p className="text-lg text-foreground/70 mb-12 max-w-lg leading-relaxed">
              Whether you're looking to hire a Full Stack Web3 developer, collaborate on a project, or enroll in my academy, I'm always open to new opportunities.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-cyan group-hover:bg-cyan/10 group-hover:border-cyan/20 transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-sm text-foreground/50 uppercase tracking-widest mb-1">Email</div>
                  <a
                    className="text-xl font-bold hover:text-cyan transition-colors"
                    href={`mailto:${contactEmail}`}
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-cyan group-hover:bg-cyan/10 group-hover:border-cyan/20 transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-sm text-foreground/50 uppercase tracking-widest mb-1">Location</div>
                  <div className="text-xl font-bold">{personalInfo.location}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {personalInfo.socials.map((social) => {
                const Icon = social.icon === "Github" ? Github : social.icon === "Twitter" ? Twitter : Linkedin;
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-cyan/50 hover:text-cyan transition-all"
                  >
                    <Icon size={24} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-12 rounded-[40px] bg-white/[0.03] border border-white/5 backdrop-blur-sm relative"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground/50 ml-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-6 py-4 rounded-2xl bg-white/[0.05] border border-white/5 focus:border-cyan/50 focus:outline-none transition-all placeholder:text-foreground/20"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground/50 ml-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-6 py-4 rounded-2xl bg-white/[0.05] border border-white/5 focus:border-cyan/50 focus:outline-none transition-all placeholder:text-foreground/20"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/50 ml-2">Subject</label>
                <input
                  type="text"
                  className="w-full px-6 py-4 rounded-2xl bg-white/[0.05] border border-white/5 focus:border-cyan/50 focus:outline-none transition-all placeholder:text-foreground/20"
                  placeholder="Project Inquiry"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/50 ml-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-6 py-4 rounded-2xl bg-white/[0.05] border border-white/5 focus:border-cyan/50 focus:outline-none transition-all placeholder:text-foreground/20 resize-none"
                  placeholder="Your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-5 rounded-2xl bg-cyan text-background font-bold text-lg flex items-center justify-center gap-3 hover:opacity-90 transition-all shadow-lg shadow-cyan/20 group"
              >
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
