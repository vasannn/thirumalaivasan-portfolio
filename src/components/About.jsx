import React from "react";
import profileImage from "../assets/about/image.png";

import reactLogo from "../assets/about/react.png";
import nodeLogo from "../assets/about/node.png";
import mongoLogo from "../assets/about/mongodb.png";
import djangoLogo from "../assets/about/django.png";
import railsLogo from "../assets/about/rails.png";
import postgresLogo from "../assets/about/postgresql.png";
import dockerLogo from "../assets/about/docker.png";

const techStack = [
  {
    name: "React",
    logo: reactLogo,
  },
  {
    name: "Node",
    logo: nodeLogo,
  },
  {
    name: "MongoDB",
    logo: mongoLogo,
  },
  {
    name: "Django",
    logo: djangoLogo,
  },
  {
    name: "Rails",
    logo: railsLogo,
  },
  {
    name: "PostgreSQL",
    logo: postgresLogo,
  },
  {
    name: "Docker",
    logo: dockerLogo,
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#09090B] py-28 px-6 md:px-10 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(83,65,197,0.12),transparent_35%)]" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center relative z-10">
        
        {/* Left Image */}
        <div className="w-full lg:w-[420px] shrink-0 flex justify-center">
          <div className="relative group">
            
            <div className="absolute -inset-2 rounded-[32px] bg-gradient-to-r from-[#5341C5]/20 to-transparent blur-xl opacity-60 group-hover:opacity-100 transition duration-500" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-3">
              <img
                src={profileImage}
                alt="Thirumalaivasan Kannan"
                className="w-[320px] md:w-[380px] rounded-[24px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex-1">
          <p className="text-sm text-[#5341C5] uppercase tracking-[0.2em] font-medium mb-4">
            About
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Software Engineer with production-focused engineering experience.
          </h2>

          <p className="text-zinc-400 text-lg leading-8 mt-8 max-w-3xl">
            Software Engineer with hands-on experience
            building scalable backend systems and
            full-stack applications across fintech,
            SaaS, enterprise, and government domains.
          </p>

          <p className="text-zinc-400 text-lg leading-8 mt-5 max-w-3xl">
            Experienced in Ruby on Rails, Django,
            React.js, PostgreSQL, Docker,
            CI/CD pipelines, distributed systems,
            authentication and production-grade
            backend workflows.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10">
           {[
              {
                number: "3",
                label: "Internships",
              },
              {
                number: "1",
                label: "Full-Time Role",
              },
              {
                number: "1+",
                label: "Years Experience",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-[24px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-5 hover:border-white/20 transition"
              >
                <h3 className="text-3xl font-bold text-white">
                  {item.number}
                </h3>

                <p className="text-sm text-zinc-500 mt-2">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Tech Logos */}
          <div className="mt-12">
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-5">
              Technologies
            </p>

            <div className="flex flex-wrap gap-4">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-white/20 transition backdrop-blur-xl"
                >
                  <img
                    src={tech.logo}
                    alt={tech.name}
                    className="w-10 h-10 object-contain group-hover:scale-110 transition"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;