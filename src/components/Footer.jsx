import React from "react";
import resumePdf from "../assets/resume.pdf";

const Footer = () => {
  return (
    <footer className="bg-[#09090B] border-t border-white/10">
      
      {/* CTA Section */}
      <div className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center border-b border-white/10">
        
        <p className="text-sm text-[#5341C5] uppercase tracking-[0.2em] font-medium mb-5">
          Open to Opportunities
        </p>

        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
          Let’s build something impactful.
        </h2>

        <p className="text-zinc-400 text-lg leading-8 mt-6 max-w-2xl mx-auto">
          Open to Software Engineer,
          Backend Engineer, Full Stack and
          Product Engineering opportunities.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          
          <a
            href="mailto:thirumalaivasank.13@gmail.com"
            className="rounded-xl bg-white text-black px-6 py-3 font-medium hover:scale-[1.02] transition"
          >
            Email Me
          </a>

          <a
            href={resumePdf}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-white hover:bg-white/10 transition"
          >
            View Resume
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-12">
          
          {/* Left */}
          <div className="max-w-md">
            <h2 className="text-2xl font-semibold text-white tracking-tight">
              Thirumalaivasan Kannan
            </h2>

            <p className="text-zinc-400 mt-4 leading-7">
              Software Engineer focused on building
              scalable backend systems and
              production-grade applications across
              fintech, SaaS and enterprise systems.
            </p>
          </div>

          {/* Right */}
          <div className="grid grid-cols-2 gap-12">
            
            {/* Navigation */}
            <div>
              <h3 className="text-white font-medium mb-5">
                Navigation
              </h3>

              <div className="flex flex-col gap-3 text-zinc-400">
                <a href="#about" className="hover:text-white transition">
                  About
                </a>

                <a href="#experience" className="hover:text-white transition">
                  Experience
                </a>

                <a href="#projects" className="hover:text-white transition">
                  Projects
                </a>

                <a href="#skills" className="hover:text-white transition">
                  Skills
                </a>

                <a href="#education" className="hover:text-white transition">
                  Education
                </a>
              </div>
            </div>

            {/* Connect */}
            <div>
              <h3 className="text-white font-medium mb-5">
                Connect
              </h3>

              <div className="flex flex-col gap-3 text-zinc-400">
                <a
                  href="mailto:thirumalaivasank.13@gmail.com"
                  className="hover:text-white transition"
                >
                  Email
                </a>

                <a
                  href="https://github.com/vasannn"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  GitHub
                </a>

                <a
                  href="https://linkedin.com/in/thirumalaivasan-kannan"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  LinkedIn
                </a>

                <a
                  href="https://leetcode.com/vasannn"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  LeetCode
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Thirumalaivasan Kannan
          </p>

          <p className="text-sm text-zinc-500">
            Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;