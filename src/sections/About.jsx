import { motion } from "framer-motion";
import { about, profile } from "@/data/portfolio";
import profileImg from "@/data/profile1.jpg";

const About = () => {
  return (
    <section id="about" className="relative py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            A bit <span className="gradient-text">about me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 md:gap-10 items-center">
          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="md:col-span-2"
          >
            <div className="relative group mx-auto max-w-sm">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-fuchsia-500 via-purple-500 to-cyan-500 opacity-60 blur-xl group-hover:opacity-90 transition-opacity" />
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass">
                <img
                  src={profileImg}
                  alt="Kashish Agrahari"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              {/* Decorative tag */}
              <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 text-sm">
                <div className="font-display font-semibold">{profile.short}</div>
                <div className="text-xs text-app-muted">{profile.role}</div>
              </div>
            </div>
          </motion.div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-3 space-y-6"
          >
            <p className="text-lg leading-relaxed text-app">{about.intro}</p>
            <p className="text-app-muted leading-relaxed">{about.body}</p>

            <div className="grid grid-cols-2 gap-3 pt-4">
              {about.highlights.map((h) => (
                <div
                  key={h.label}
                  className="glass rounded-2xl p-4 hover:bg-app-soft transition-colors"
                >
                  <div className="text-xs uppercase tracking-wider text-app-muted">
                    {h.label}
                  </div>
                  <div className="mt-1 font-display font-semibold text-app">
                    {h.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
