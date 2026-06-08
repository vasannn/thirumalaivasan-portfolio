import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import heroVideo from "../assets/hero video/Developer_introduces_self_and_sk…_202606051918.mp4";
import resumePdf from "../assets/resume.pdf";

const Hero = () => {
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playCount, setPlayCount] = useState(0);
  const [autoFinished, setAutoFinished] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out",
    });

    const video = videoRef.current;

    if (!video) return;

    const tryAutoplay = async () => {
      try {
        // Try autoplay WITH audio
        video.muted = false;
        video.volume = 1;

        await video.play();

        setIsMuted(false);
        setIsPlaying(true);
      } catch (err) {
        // Browser blocked autoplay audio
        try {
          video.muted = true;
          video.volume = 1;

          await video.play();

          setIsMuted(true);
          setIsPlaying(true);
        } catch (error) {
          console.error("Video autoplay failed", error);
        }
      }
    };

    tryAutoplay();

    const handleEnded = async () => {
      // Initial autoplay → only 2 times
      if (!autoFinished) {
        setPlayCount((prev) => {
          const updated = prev + 1;

          if (updated < 2) {
            video.play();
          } else {
            video.pause();
            setIsPlaying(false);
            setAutoFinished(true);
          }

          return updated;
        });
      } else {
        // Future plays only ONCE
        setIsPlaying(false);
      }
    };

    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("ended", handleEnded);
    };
  }, [autoFinished]);

  const toggleVideo = async () => {
    const video = videoRef.current;

    if (!video) return;

    try {
      // First interaction -> force audio
      if (isMuted) {
        video.pause();

        video.muted = false;
        video.defaultMuted = false;
        video.volume = 1;

        setIsMuted(false);
      }

      // future plays only once
      video.loop = false;

      if (video.paused) {
        await video.play();
        setIsPlaying(true);
      } else {
        video.pause();
        setIsPlaying(false);
      }
    } catch (err) {
      console.error("Playback error:", err);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#09090B] text-white">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/40 z-10" />

      {/* Accent Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(83,65,197,0.18),transparent_35%)] z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-10 min-h-screen flex items-center">
        <div className="max-w-4xl">

          {/* Badge */}
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 mb-6 backdrop-blur-md"
          >
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm text-zinc-300">
              Open to Software Engineering Opportunities
            </span>
          </div>

          {/* Name */}
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]"
          >
            Thirumalaivasan <br />
            <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              Kannan
            </span>
          </h1>

          {/* Role */}
          <h2
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-5 text-xl md:text-2xl font-medium text-zinc-300"
          >
            Software Engineer & Full Stack Developer
          </h2>

          {/* Description */}
          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="mt-6 text-base md:text-lg text-zinc-300 max-w-2xl leading-8"
          >
            Building scalable backend systems and
            production-grade applications across fintech,
            SaaS, and enterprise systems.
          </p>

          {/* CTA Buttons */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href={resumePdf}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-white text-black px-6 py-3 font-medium hover:scale-[1.02] transition"
            >
              Resume
            </a>

            <a
              href="https://github.com/vasannn"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium hover:bg-white/10 transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/thirumalaivasan-kannan"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium hover:bg-white/10 transition"
            >
              LinkedIn
            </a>

            <a
              href="https://leetcode.com/vasannn"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium hover:bg-white/10 transition"
            >
              LeetCode
            </a>
          </div>

          {/* Contact */}
          <div
            data-aos="fade-up"
            data-aos-delay="500"
            className="mt-12 flex flex-wrap gap-4"
          >
            <a
              href="mailto:thirumalaivasank.13@gmail.com"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-300 backdrop-blur-md hover:bg-white/10 transition"
            >
              ✉ thirumalaivasank.13@gmail.com
            </a>

            <a
              href="tel:+919566736768"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-300 backdrop-blur-md hover:bg-white/10 transition"
            >
              ☎ +91 95667 36768
            </a>
          </div>
        </div>
      </div>

      {/* Play Button */}
      <button
        onClick={toggleVideo}
        className="absolute bottom-10 right-8 z-30 flex items-center gap-3 rounded-full border border-white/10 bg-black/30 backdrop-blur-xl px-5 py-3 hover:bg-black/50 transition"
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#5341C5]">
          {isPlaying ? (
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg
              className="w-4 h-4 text-white ml-0.5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </div>

        <span className="text-sm text-zinc-300">
          {isPlaying
            ? "Pause Reel"
            : isMuted
            ? "Play Intro With Audio"
            : "Play Reel"}
        </span>
      </button>
    </section>
  );
};

export default Hero;