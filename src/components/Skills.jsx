import React from "react";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Redux",
      "Flutter",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "JavaScript",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Ruby on Rails",
      "Django",
      "Flask",
      "Node.js",
      "REST APIs",
      "JWT",
      "RBAC",
      "Microservices",
    ],
  },
  {
    title: "Databases",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis",
      "Supabase",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS EC2",
      "Docker",
      "Jenkins",
      "CI/CD",
      "Linux",
      "Sidekiq",
      "Nginx",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "Bitbucket",
      "Postman",
      "Jira",
      "Trivy",
      "Supervisord",
    ],
  },
  {
    title: "Core Concepts",
    skills: [
      "Distributed Systems",
      "Scalability",
      "API Design",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "DSA",
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-[#09090B] py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="text-sm text-[#5341C5] uppercase tracking-[0.2em] font-medium mb-4">
            Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Technical Expertise
          </h2>

          <p className="text-zinc-400 mt-5 max-w-2xl text-lg">
            Experience across backend engineering,
            distributed systems, full-stack development,
            cloud infrastructure and production workflows.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-7 hover:border-white/20 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-white mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300 hover:border-[#5341C5]/40 hover:text-white transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;