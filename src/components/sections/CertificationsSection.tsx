"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { BadgeCheck } from "lucide-react";
import { FileText, Upload } from "lucide-react";
import { certifications } from "@/data/portfolio";

const academicDocuments = [
  {
    title: "Secondary School Certificate",
    label: "Class 10 · 100%",
    status: "View PDF",
    href: "/education/class-10.pdf",
  },
  {
    title: "Intermediate Certificate",
    label: "Class 12 · 96.2%",
    status: "View PDF",
    href: "/education/class-12.pdf",
  },
  {
    title: "B.Tech Semester Mark Sheets",
    label: "Semesters 1–8",
    status: "View semesters",
    href: "/education/manav-rachna/Semester 8.pdf",
  },
];

export default function CertificationsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="section-pad relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-14">
            <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
              06 / Certifications
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Credentials
            </h2>
            <div className="mt-3 h-px w-16 bg-gradient-to-r from-indigo-500 to-transparent" />
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass rounded-2xl p-5 border border-white/5 card-hover group"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: `${cert.color}15` }}
                  >
                    {cert.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    {cert.url ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-white leading-tight hover:text-indigo-300 transition-colors"
                      >
                        {cert.title}
                      </a>
                    ) : (
                      <h3 className="text-sm font-semibold text-white leading-tight">
                        {cert.title}
                      </h3>
                    )}
                    <p className="text-xs text-white/40 mt-1">Issued by {cert.issuer}</p>
                    {cert.verified && (
                      <div className="flex items-center gap-1 mt-2">
                        <BadgeCheck size={12} style={{ color: cert.color }} />
                        <span className="text-xs" style={{ color: cert.color }}>Verified</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-mono text-white/35 uppercase tracking-widest">Academic documents</p>
                <h3 className="text-xl font-semibold text-white mt-1">Certificates & mark sheets</h3>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {academicDocuments.map((document, i) => (
                <motion.div
                  key={document.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="relative overflow-hidden rounded-2xl border border-dashed border-white/10 bg-white/[0.025] p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-300 flex items-center justify-center">
                      <FileText size={20} />
                    </div>
                    <a
                      href={document.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-mono text-white/55 hover:text-white hover:border-indigo-400/30 transition-colors"
                    >
                      <Upload size={10} />
                      {document.status}
                    </a>
                  </div>
                  <h4 className="mt-5 text-sm font-semibold text-white">{document.title}</h4>
                  <p className="mt-1 text-xs text-white/40">{document.label}</p>
                  {i === 2 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {Array.from({ length: 8 }, (_, semesterIndex) => semesterIndex + 1).map((semester) => (
                        <a
                          key={semester}
                          href={`/education/manav-rachna/Semester ${semester}.pdf`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 text-[10px] text-white/45 hover:text-indigo-300 hover:border-indigo-400/25 transition-colors"
                        >
                          S{semester}
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
