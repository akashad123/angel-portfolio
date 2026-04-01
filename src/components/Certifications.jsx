import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const certs = [
  {
    name: "Google Cybersecurity Certificate",
    issuer: "Google / Coursera",
    year: "2024",
    badge: "🎖️",
    color: "#22D3EE",
  },
  {
    name: "Ethical Hacking Essentials",
    issuer: "EC-Council (CodeRed)",
    year: "2024",
    badge: "🛡️",
    color: "#38BDF8",
  },
  {
    name: "Network Defense Essentials",
    issuer: "EC-Council (CodeRed)",
    year: "2024",
    badge: "🌐",
    color: "#22D3EE",
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2023",
    badge: "🔐",
    color: "#38BDF8",
  },
  {
    name: "Python for Cybersecurity",
    issuer: "Infosec / Coursera",
    year: "2024",
    badge: "🐍",
    color: "#22D3EE",
  },
  {
    name: "Digital Forensics Essentials",
    issuer: "EC-Council (CodeRed)",
    year: "2024",
    badge: "🔍",
    color: "#38BDF8",
  },
];

export default function Certifications() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Heading: slide up + fade
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Cards: rise + blur to sharp, staggered
      const cards = cardsRef.current.querySelectorAll(".cert-card");
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 80,
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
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
      id="certifications"
      className="relative bg-bg w-full py-[15vh] px-[4vw] overflow-hidden font-sans"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[130px] pointer-events-none -translate-y-1/2" />

      <div className="relative z-10">

        {/* Header */}
        <div ref={headingRef} className="mb-[8vh]">
          <p className="text-accent text-[10px] tracking-[0.3em] font-bold opacity-80 mb-4 uppercase">
            / CREDENTIALS / P. 005
          </p>
          <h2 className="font-serif text-[clamp(42px,7vw,110px)] font-[800] leading-[0.85] tracking-[-0.03em] text-primary uppercase">
            CERTIFICATIONS
          </h2>
        </div>

        {/* Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {certs.map((cert, i) => (
            <div
              key={i}
              className="cert-card group relative bg-white/[0.03] border border-white/[0.06] p-6 hover:border-accent/25 hover:bg-white/[0.06] transition-colors duration-400 will-change-[opacity,transform,filter]"
            >
              {/* Left accent bar animates on hover */}
              <div
                className="absolute top-0 left-0 w-[3px] h-0 group-hover:h-full transition-all duration-500 ease-out"
                style={{ backgroundColor: cert.color }}
              />

              {/* Badge & Year */}
              <div className="flex items-center justify-between mb-5">
                <span
                  className="text-[28px] leading-none select-none"
                  role="img"
                  aria-label={cert.name}
                >
                  {cert.badge}
                </span>
                <span className="text-accent/40 text-[10px] tracking-[0.2em] font-bold uppercase group-hover:text-accent transition-colors duration-300">
                  {cert.year}
                </span>
              </div>

              {/* Name */}
              <h3 className="text-primary/80 group-hover:text-primary font-bold text-[13px] sm:text-[14px] leading-[1.4] tracking-[0.04em] uppercase mb-3 transition-colors duration-300">
                {cert.name}
              </h3>

              {/* Expanding divider */}
              <div className="w-8 h-[1.5px] bg-accent/20 group-hover:bg-accent/60 group-hover:w-full transition-all duration-500 ease-out mb-3" />

              {/* Issuer */}
              <p className="text-muted text-[11px] tracking-[0.15em] uppercase font-medium group-hover:text-primary/60 transition-colors duration-300">
                {cert.issuer}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
