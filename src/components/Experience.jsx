import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const experiences = [
  {
    company: "Idle.sg",
    role: "Full Stack Developer",
    duration: "Nov 2025 – Apr 2026",
    tech: [
      "Flutter",
      "Ruby on Rails",
      "PostgreSQL",
      "Redis",
      "Sidekiq",
      "JWT",
    ],
    achievements: [
      "Designed scalable REST APIs with Flutter frontend, improving application performance by 30%.",
      "Delivered 4 production-grade full stack modules using Flutter + Rails + PostgreSQL.",
      "Integrated Redis + Sidekiq for async job processing reducing API latency by 40%.",
      "Implemented RBAC with JWT authentication across multiple permission tiers.",
      "Optimized PostgreSQL queries improving backend efficiency.",
      "Managed Supabase workflows and production database migrations.",
    ],
  },
  {
    company: "Prudent AI",
    role: "Software Development Intern",
    duration: "Apr 2025 – Oct 2025",
    tech: [
      "Django",
      "Docker",
      "AWS EC2",
      "Jenkins",
      "Celery",
      "Huey",
    ],
    achievements: [
      "Optimized CI/CD pipelines reducing build time by 40%.",
      "Automated backend workflows using Django signals and webhooks.",
      "Configured supervisord and memmon for fault-tolerant processing.",
      "Integrated Trivy security scans into CI/CD.",
      "Refactored backend dependencies for maintainability.",
    ],
  },
  {
    company: "Finsire Technologies",
    role: "Backend Developer Intern",
    duration: "Jan 2025 – Apr 2025",
    tech: [
      "Ruby on Rails",
      "PostgreSQL",
      "RSpec",
      "Microservices",
    ],
    achievements: [
      "Built scalable REST APIs for lending and financial systems.",
      "Worked on microservice architecture for customers, holdings and loans.",
      "Implemented middleware encryption and API integrations.",
      "Improved quality with RSpec testing reducing bugs.",
    ],
  },
  {
    company: "National Informatics Centre",
    role: "Full Stack Developer Intern",
    duration: "Jun 2024 – Jul 2024",
    tech: [
      "Vue.js",
      "Flask",
      "PostgreSQL",
      "Docker",
      "Jenkins",
      "Nginx",
    ],
    achievements: [
      "Designed GePNIC Archival Solution reducing manual archival time by 40%.",
      "Containerized services with Docker.",
      "Built CI/CD using Jenkins and GitHub.",
      "Collaborated in Agile sprints using Jira.",
      "Optimized deployment with 99% uptime.",
    ],
  },
];

const Experience = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="experience"
      className="bg-[#09090B] py-28 px-6"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="text-sm text-[#5341C5] font-medium uppercase tracking-[0.2em] mb-4">
            Experience
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Engineering Experience
          </h2>

          <p className="text-zinc-400 mt-5 max-w-2xl text-lg">
            Building production-grade systems across fintech,
            SaaS, enterprise and government domains.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
        {/* Center Timeline Line */}
        <div className="absolute left-1/2 top-0 h-full w-[1px] bg-white/10 -translate-x-1/2 hidden md:block" />

        <div className="space-y-10">
            {experiences.map((exp, index) => {
            const isOpen = openIndex === index;
            const isLeft = index % 2 === 0;

            return (
                <div
                key={exp.company}
                className={`relative flex items-center ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                }`}
                >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 z-20">
                    <div className="w-4 h-4 rounded-full bg-[#5341C5] shadow-[0_0_20px_rgba(83,65,197,0.5)]" />
                </div>

                {/* Card */}
                <div className="w-full md:w-[46%]">
                    <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]">
                    
                    {/* Header */}
                    <button
                        onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                        }
                        className="w-full p-7 text-left"
                    >
                        <div className="flex justify-between gap-4">
                        <div>
                            <h3 className="text-2xl font-semibold text-white">
                            {exp.company}
                            </h3>

                            <p className="text-zinc-300 mt-1">
                            {exp.role}
                            </p>

                            <p className="text-sm text-zinc-500 mt-2">
                            {exp.duration}
                            </p>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-2 mt-5">
                            {exp.tech.map((tech) => (
                                <span
                                key={tech}
                                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300"
                                >
                                {tech}
                                </span>
                            ))}
                            </div>
                        </div>

                        {/* Dropdown Icon */}
                        <svg
                            className={`w-5 h-5 text-zinc-500 transition-transform duration-300 shrink-0 ${
                            isOpen ? "rotate-180" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                            />
                        </svg>
                        </div>
                    </button>

                    {/* Dropdown Content */}
                    <div
                        className={`transition-all duration-500 overflow-hidden ${
                        isOpen
                            ? "max-h-[500px] opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                    >
                        <div className="px-7 pb-7 border-t border-white/10">
                        <ul className="mt-6 space-y-4">
                            {exp.achievements.map((point) => (
                            <li
                                key={point}
                                className="flex gap-3 text-zinc-300 leading-7"
                            >
                                <span className="text-[#5341C5] mt-2">
                                ●
                                </span>
                                {point}
                            </li>
                            ))}
                        </ul>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
            );
            })}
        </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;