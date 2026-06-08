import React from "react";

const education = [
  {
    degree: "B.Tech – Information Technology",
    institution: "SSN College of Engineering",
    location: "Chennai",
    duration: "2021 – 2025",
  },
  {
    degree: "Higher Secondary Education",
    institution: "Nag Vidhyashram CBSE School",
    location: "Vellore",
    duration: "2020 – 2021",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="bg-[#09090B] py-28 px-6"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="text-sm text-[#5341C5] uppercase tracking-[0.2em] font-medium mb-4">
            Education
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Academic Background
          </h2>

          <p className="text-zinc-400 mt-5 text-lg max-w-2xl">
            Strong academic foundation in information
            technology, software engineering and
            computer science fundamentals.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-white/10 ml-4">
          {education.map((item) => (
            <div
              key={item.institution}
              className="relative pl-10 pb-12"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-9px] top-2 w-4 h-4 rounded-full bg-[#5341C5] shadow-[0_0_20px_rgba(83,65,197,0.5)]" />

              {/* Card */}
              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-7 hover:border-white/20 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-5">
                  
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      {item.degree}
                    </h3>

                    <p className="text-zinc-300 mt-2">
                      {item.institution}
                    </p>

                    <p className="text-zinc-500 mt-1 text-sm">
                      {item.location}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300">
                      {item.duration}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;