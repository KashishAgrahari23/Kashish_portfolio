import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Github, Linkedin, Leetcode } from "@/components/BrandIcons";
import { profile } from "@/data/portfolio";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-24 sm:pt-28 pb-20 overflow-hidden"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto text-center space-y-7 relative z-10"
      >
        <motion.div variants={fadeUp} className="flex justify-center">
          <div className="glass rounded-full px-4 py-1.5 flex items-center gap-2 text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-app-muted">Available for new opportunities</span>
          </div>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight"
        >
          <span className="text-app">Hi, I'm </span>
          <span className="gradient-text">{profile.name.split(" ")[0]}</span>
          <br />
          <span className="text-app-muted text-2xl sm:text-3xl md:text-5xl font-medium">
            {profile.role}
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-sm sm:text-base md:text-lg text-app-muted max-w-2xl mx-auto leading-relaxed px-2"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 pt-4 max-w-sm sm:max-w-none mx-auto w-full"
        >
          <button
            onClick={() => scrollTo("projects")}
            className="group inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-gradient-to-r from-fuchsia-500 via-purple-600 to-cyan-500 text-white text-sm sm:text-base font-medium hover:opacity-95 hover:scale-[1.02] transition-all w-full sm:w-auto"
          >
            <Sparkles className="w-4 h-4" />
            View my work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="px-5 sm:px-6 py-3 rounded-full glass text-app text-sm sm:text-base font-medium hover:bg-app-soft transition-colors w-full sm:w-auto"
          >
            Get in touch
          </button>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="flex items-center justify-center gap-4 pt-6"
        >
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="h-10 w-10 rounded-full glass flex items-center justify-center hover:bg-app-soft transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="h-10 w-10 rounded-full glass flex items-center justify-center hover:bg-app-soft transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={profile.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="h-10 w-10 rounded-full glass flex items-center justify-center hover:bg-app-soft transition-colors"
          >
            <Leetcode className="w-4 h-4" />
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="flex flex-wrap items-center justify-center gap-2 pt-8"
        >
          {["MERN", "RAG", "LangChain", "TypeScript", "Next.js", "MongoDB"].map(
            (tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1.5 rounded-full glass text-app-muted"
              >
                {tag}
              </span>
            )
          )}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-app-muted text-xs"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="h-8 w-px bg-current"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
