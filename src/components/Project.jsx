import React from "react";

const projects = [
  {
    title: "Microservices Lending Platform",
    subtitle: "Distributed Financial Lending Architecture",
    stack: [
      "Ruby",
      "PostgreSQL",
      "REST APIs",
      "JWT",
      "Microservices",
    ],
    description:
      "Designed a scalable microservices-based lending platform with distributed architecture for modular service communication and financial workflows.",

    features: [
      "Built 4 independent microservices with REST APIs for modular communication.",
      "Implemented JWT authentication for secure access and authorization.",
      "Optimized database queries improving response time and scalability.",
      "Designed service isolation architecture for better maintainability.",
    ],
  },

  {
    title: "Project & Task Management System",
    subtitle: "AI-Powered Project Collaboration Platform",
    stack: [
        "MERN",
        "Gemini AI",
        "MongoDB Atlas",
        "JWT",
        "RBAC",
    ],
    description:
        "Built a Kanban-based project and task management platform with AI-powered task summarization and scalable backend architecture.",

    features: [
        "Built drag-and-drop Kanban workflow for project tracking.",
        "Integrated Gemini AI for intelligent task summarization.",
        "Implemented JWT authentication with role-based access control.",
        "Designed scalable REST APIs for task and project management.",
        "Built responsive UI optimized for multiple screen sizes.",
    ],
    },

  {
    title: "Smart Pipeline Route Optimization System",
    subtitle: "Graph-Based Logistics Optimization",
    stack: [
      "Python",
      "MySQL",
      "Google Maps API",
      "Graph Algorithms",
      "HTML",
    ],
    description:
      "Designed an intelligent route optimization system for pipeline networks using graph algorithms to improve transport efficiency.",

    features: [
      "Applied Minimum Spanning Tree algorithms for optimal routing.",
      "Reduced transport distance improving network efficiency.",
      "Integrated Google Maps API for route visualization.",
      "Built an optimized route planning workflow.",
    ],
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-[#09090B] py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="text-sm text-[#5341C5] uppercase tracking-[0.2em] font-medium mb-4">
            Projects
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Featured Engineering Projects
          </h2>

          <p className="text-zinc-400 mt-5 max-w-2xl text-lg">
            Building scalable systems with a focus on
            distributed architecture, backend engineering
            and performance optimization.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden hover:border-white/20 transition-all duration-500"
            >
              {/* Top Visual */}
              <div className="relative h-52 border-b border-white/10 bg-gradient-to-br from-[#5341C5]/20 via-[#0F172A] to-black overflow-hidden">
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_left,#5341C5,transparent_40%)]" />

                <div className="absolute bottom-6 left-6">
                  <p className="text-zinc-400 text-sm mb-2">
                    {project.subtitle}
                  </p>

                  <h3 className="text-2xl font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-zinc-400 leading-7">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mt-8">
                  <h4 className="text-sm uppercase tracking-wider text-zinc-500 mb-4">
                    Key Highlights
                  </h4>

                  <ul className="space-y-4">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 text-zinc-300"
                      >
                        <span className="text-[#5341C5]">
                          ●
                        </span>

                        <span className="leading-7">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-2 mt-8">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;