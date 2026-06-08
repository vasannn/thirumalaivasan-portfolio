import React, { useEffect, useState } from "react";
import resumePdf from "../assets/resume.pdf";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const navItems = [
    "about",
    "experience",
    "projects",
    "skills",
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navItems.map((id) =>
        document.getElementById(id)
      );

      const scrollPosition = window.scrollY + 120;

      sections.forEach((section) => {
        if (!section) return;

        const offsetTop = section.offsetTop;
        const height = section.offsetHeight;

        if (
          scrollPosition >= offsetTop &&
          scrollPosition < offsetTop + height
        ) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "backdrop-blur-xl bg-black/40 border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="text-lg md:text-xl font-semibold tracking-tight text-white"
          >
            Thirumalaivasan
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-2 backdrop-blur-xl">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`relative rounded-full px-5 py-2 text-sm capitalize transition-all duration-300 ${
                  activeSection === item
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Resume Button */}
          <div className="hidden md:flex items-center">
            <a
              href={resumePdf}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-all"
            >
              Resume
            </a>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {mobileMenu ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileMenu
            ? "max-h-[400px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-6 mb-6 rounded-3xl border border-white/10 bg-[#09090B]/95 backdrop-blur-2xl p-5">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setMobileMenu(false)}
                className={`rounded-xl px-4 py-3 capitalize transition ${
                  activeSection === item
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href={resumePdf}
            target="_blank"
            rel="noreferrer"
            className="mt-4 block w-full rounded-xl bg-white py-3 font-medium text-black hover:opacity-90 transition text-center"
          >
            View Resume
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;