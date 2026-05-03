import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Github } from "@/components/BrandIcons";
import { projects } from "@/data/portfolio";

const Projects = () => {
  return (
    <section id="projects" className="relative py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Selected <span className="gradient-text">work</span>
          </h2>
          <p className="mt-3 text-app-muted max-w-xl mx-auto">
            A few things I've shipped, built end-to-end across real-time, AI, and platform engineering.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`group relative overflow-hidden rounded-3xl glass p-6 md:p-8 ${
                i === 0 ? "md:col-span-2" : ""
              }`}
            >
              {/* gradient accent */}
              <div
                className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br ${p.accent} opacity-20 blur-3xl group-hover:opacity-40 transition-opacity`}
              />

              <div className="relative flex flex-col h-full">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs accent-text uppercase tracking-wider">
                      {p.subtitle}
                    </div>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl md:text-3xl font-semibold text-app">
                      {p.title}
                    </h3>
                  </div>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${p.title}`}
                    className="h-10 w-10 rounded-full bg-app-soft flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-fuchsia-500 group-hover:to-cyan-500 group-hover:text-white transition-all"
                  >
                    <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                  </a>
                </div>

                <p className="mt-4 text-sm md:text-base text-app-muted leading-relaxed">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-app-soft text-app-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-app flex items-center gap-3 text-sm">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-app-muted hover:accent-text transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" /> Source
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
