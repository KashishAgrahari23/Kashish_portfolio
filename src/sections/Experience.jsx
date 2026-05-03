import { motion } from "framer-motion";
import { Briefcase, MapPin, CalendarDays } from "lucide-react";
import { experience, skills } from "@/data/portfolio";

const Experience = () => {
  return (
    <section id="experience" className="relative py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Where I've <span className="gradient-text">worked</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline rail */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-fuchsia-500/40 via-purple-500/40 to-cyan-500/40" />

          <div className="space-y-12">
            {experience.map((job, i) => (
              <motion.div
                key={job.company + i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative grid md:grid-cols-2 gap-6 md:gap-12 items-start"
              >
                {/* Timeline dot */}
                <span className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 h-3 w-3 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 ring-4 ring-[var(--bg)]" />

                <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:order-2 md:pl-12"}`}>
                  <div className="text-xs accent-text font-medium tracking-wider flex items-center gap-2 md:justify-end">
                    {i % 2 !== 0 && <CalendarDays className="w-3.5 h-3.5" />}
                    {job.period}
                    {i % 2 === 0 && <CalendarDays className="w-3.5 h-3.5" />}
                  </div>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-app">
                    {job.role}
                  </h3>
                  <div className="mt-1 text-sm text-app-muted flex flex-wrap items-center gap-x-2 gap-y-1 md:justify-end">
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5" />
                      {job.company}
                    </span>
                    <span className="hidden sm:inline">•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                  </div>
                </div>

                <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "" : "md:order-1 md:pr-12 md:text-right"}`}>
                  <div className="glass rounded-2xl p-5 sm:p-6 hover:-translate-y-0.5 transition-transform">
                    <ul className="space-y-2.5 text-sm text-app-muted leading-relaxed text-left">
                      {job.bullets.map((b, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="accent-text mt-1.5">▹</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {job.tags.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-2.5 py-1 rounded-full bg-app-soft accent-text"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <h3 className="text-center font-display text-xl sm:text-2xl md:text-3xl font-semibold mb-8">
            My <span className="gradient-text">toolbox</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((s) => (
              <div
                key={s.group}
                className="glass rounded-2xl p-5 hover:bg-app-soft transition-colors"
              >
                <div className="text-xs uppercase tracking-wider text-app-muted mb-3">
                  {s.group}
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <span
                      key={it}
                      className="text-xs px-2.5 py-1 rounded-full bg-app-soft text-app"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
