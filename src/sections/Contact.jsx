import { motion } from "framer-motion";
import { Mail, Phone, ArrowUpRight, Heart } from "lucide-react";
import { Github, Linkedin, Leetcode } from "@/components/BrandIcons";
import { profile } from "@/data/portfolio";

const Contact = () => {
  return (
    <section id="contact" className="relative py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Let's <span className="gradient-text">build</span> something.
          </h2>
          <p className="mt-4 text-app-muted max-w-xl mx-auto">
            Got an interesting role, project, or idea? My inbox is open. I usually reply within a day.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid md:grid-cols-2 gap-4"
        >
          <a
            href={`mailto:${profile.email}`}
            className="group glass rounded-2xl p-6 flex items-start gap-4 hover:translate-y-[-2px] transition-all"
          >
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center text-white">
              <Mail className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs uppercase tracking-wider text-app-muted">
                Email
              </div>
              <div className="mt-0.5 font-display font-semibold text-app truncate">
                {profile.email}
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-app-muted group-hover:rotate-45 group-hover:accent-text transition-all" />
          </a>

          <a
            href={`tel:${profile.phone}`}
            className="group glass rounded-2xl p-6 flex items-start gap-4 hover:translate-y-[-2px] transition-all"
          >
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs uppercase tracking-wider text-app-muted">
                Phone
              </div>
              <div className="mt-0.5 font-display font-semibold text-app">
                +91 {profile.phone}
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-app-muted group-hover:rotate-45 group-hover:accent-text transition-all" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 flex items-center justify-center gap-3"
        >
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="h-12 w-12 rounded-full glass flex items-center justify-center hover:bg-app-soft transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="h-12 w-12 rounded-full glass flex items-center justify-center hover:bg-app-soft transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={profile.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="h-12 w-12 rounded-full glass flex items-center justify-center hover:bg-app-soft transition-colors"
          >
            <Leetcode className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="mt-20 pt-8 border-t border-app flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 text-center text-xs text-app-muted">
          <span>© {new Date().getFullYear()} {profile.name}.</span>
          <span className="inline-flex items-center gap-1.5">
            Built with
            <Heart className="w-3.5 h-3.5 fill-current accent-3-text animate-pulse" />
            by {profile.short}
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
