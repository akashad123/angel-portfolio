import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "3+", label: "Years Learning Security" },
  { value: "10+", label: "Tools & Technologies" },
  { value: "4+", label: "Security Projects Built" },
];

const paragraphs = [
  "I'm Angel — a cybersecurity-focused developer with a relentless drive to understand how systems break, and how to make them unbreakable. My foundation sits at the intersection of security analysis and backend engineering.",
  "I approach every project with an attacker's mindset — threat-modelling infrastructure, hardening access controls, and auditing code before it ships. Whether it's a Bash reconnaissance toolkit or a Python-based intrusion detector, I build with security baked in from day one.",
  "Continuous learning is non-negotiable. I study CVEs, OWASP methodologies, and real-world breach case studies to stay ahead of evolving threats. Currently deepening expertise in red teaming, network forensics, and cloud security.",
];

const quote =
  '"Think like the attacker. Build like the defender. Never stop questioning."';

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // --- Label line draw ---
      gsap.fromTo(
        ".about-label-line",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // --- Heading: letter-by-letter mask reveal ---
      gsap.fromTo(
        ".about-heading-char",
        { yPercent: 110 },
        {
          yPercent: 0,
          stagger: 0.035,
          duration: 0.7,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".about-heading-wrap",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // --- Paragraphs: each line mask-reveals upward ---
      gsap.fromTo(
        ".about-para",
        { yPercent: 100 },
        {
          yPercent: 0,
          stagger: 0.18,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-body",
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );

      // --- Quote: separate mask reveal after paras ---
      gsap.fromTo(
        ".about-quote",
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-quote-wrap",
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );

      // --- Stats: each number counts up from 0 + slides in ---
      gsap.fromTo(
        ".about-stat",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.14,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-stats",
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-bg w-full py-[15vh] px-[4vw] overflow-hidden font-sans"
    >
      {/* Ambient glow blob */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="relative z-10 max-w-[900px]">

        {/* Label */}
        <div className="mb-8">
          <p className="text-accent text-[10px] tracking-[0.3em] font-bold opacity-80 mb-4 uppercase">
            / WHO AM I / P. 002
          </p>
          <div className="about-label-line w-16 h-[1.5px] bg-accent opacity-60 mb-8" />
        </div>

        {/* Heading — mask per character */}
        <div className="about-heading-wrap overflow-hidden mb-[6vh]">
          <h2 className="font-serif text-[clamp(42px,7vw,110px)] font-[800] leading-[0.85] tracking-[-0.03em] text-primary uppercase flex">
            {"ABOUT".split("").map((char, i) => (
              <span
                key={i}
                className="about-heading-char inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </h2>
        </div>

        {/* Body paragraphs — each wrapped in overflow-hidden mask */}
        <div className="about-body flex flex-col gap-5 max-w-[680px]">
          {paragraphs.map((para, i) => (
            <div key={i} className="overflow-hidden">
              <p
                className={`about-para leading-[1.8] will-change-transform ${
                  i === 0
                    ? "text-primary/80 text-[clamp(14px,1.2vw,18px)]"
                    : "text-primary/55 text-[clamp(13px,1.1vw,16px)]"
                }`}
              >
                {para}
              </p>
            </div>
          ))}

          {/* Quote — its own mask slot */}
          <div className="about-quote-wrap overflow-hidden mt-1">
            <p className="about-quote text-accent/70 text-[clamp(13px,1.1vw,16px)] leading-[1.8] italic will-change-transform">
              {quote}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="about-stats mt-[8vh] flex flex-wrap gap-y-8 gap-x-12 md:gap-x-20 border-t border-white/5 pt-8">
          {stats.map((s, i) => (
            <div key={i} className="about-stat flex flex-col gap-1">
              <span className="font-serif text-[clamp(32px,4vw,56px)] font-[800] text-accent leading-none tracking-[-0.03em]">
                {s.value}
              </span>
              <span className="text-primary/40 text-[10px] tracking-[0.2em] uppercase font-bold">
                {s.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
