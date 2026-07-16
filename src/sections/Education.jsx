import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import { SectionHeading } from "./About";

export default function Education() {
  return (
    <section
      id="education"
      className="section-padding bg-[#020817] relative overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="A strong foundation in computer science with a major in Artificial Intelligence and a focus on backend engineering."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
          glass-card
          surface-card
          rounded-3xl
          p-5 sm:p-8
          border border-white/5
          hover:border-slate-200/15
          transition-all duration-500
          surface-card-hover
          "
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
              <GraduationCap size={28} className="text-cyan-400" />
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                B.Tech Computer Science Engineering
              </h3>

              <p className="text-cyan-400">Major in Artificial Intelligence</p>
            </div>
          </div>

          <div className="space-y-4 text-slate-400">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-white">
                Indian Institute of Information Technology Design and
                Manufacturing Kancheepuram
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Calendar size={16} className="text-cyan-400" />
              <span>Aug 2024 – Jun 2028</span>
            </div>

            <div className="pt-4 border-t border-white/5">
              <span className="text-xs sm:text-sm text-slate-500">CGPA</span>

              <h4 className="text-3xl sm:text-4xl font-black text-white mt-1">
                9.22
              </h4>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs sm:text-sm">
                DSA
              </span>

              <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs sm:text-sm">
                DBMS
              </span>

              <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs sm:text-sm">
                OOP
              </span>

              <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs sm:text-sm">
                Computer Architecture
              </span>

              <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs sm:text-sm">
                Big Data Analytics
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
