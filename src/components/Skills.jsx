import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "Python", pct: 85, icon: "🐍", category: "Language" },
  { name: "Penetration Testing", pct: 80, icon: "🛡️", category: "Security" },
  { name: "Network Security", pct: 78, icon: "🌐", category: "Security" },
  { name: "Bash / Shell", pct: 82, icon: "⚙️", category: "Language" },
  { name: "Linux Admin", pct: 88, icon: "🐧", category: "System" },
  { name: "Wireshark", pct: 75, icon: "🔍", category: "Tool" },
  { name: "Metasploit", pct: 70, icon: "💻", category: "Tool" },
  { name: "React / JS", pct: 72, icon: "⚛️", category: "Frontend" },
  { name: "Docker", pct: 65, icon: "🐳", category: "DevOps" },
  { name: "OWASP / CVE", pct: 80, icon: "🔐", category: "Security" },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading entrance
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Cards stagger
      const cards = gridRef.current.querySelectorAll(".skill-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, stagger: 0.07, duration: 0.6, ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Progress bars animate AFTER cards appear
      const bars = gridRef.current.querySelectorAll(".progress-fill");
      bars.forEach((bar) => {
        const target = bar.dataset.pct + "%";
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: target,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative bg-bg w-full py-[15vh] px-[4vw] overflow-hidden font-sans"
    >
      {/* Glow blob */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[140px] pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <div ref={headingRef} className="mb-[8vh]">
          <p className="text-accent text-[10px] tracking-[0.3em] font-bold opacity-80 mb-4 uppercase">
            / WHAT I KNOW / P. 004
          </p>
          <h2 className="font-serif text-[clamp(42px,7vw,110px)] font-[800] leading-[0.85] tracking-[-0.03em] text-primary uppercase">
            SKILLS
          </h2>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-6"
        >
          {skills.map((skill, i) => (
            <div
              key={i}
              className="skill-card group relative bg-white/[0.03] border border-white/[0.06] p-5 hover:border-accent/30 hover:bg-white/[0.06] transition-all duration-400 cursor-default"
            >
              {/* Bottom accent line on hover */}
              <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-accent opacity-60 group-hover:w-full transition-all duration-500 ease-out" />

              {/* Top row: icon + category */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-[26px] leading-none" role="img" aria-label={skill.name}>
                  {skill.icon}
                </span>
                <span className="text-accent/40 text-[9px] tracking-[0.2em] font-bold uppercase group-hover:text-accent/80 transition-colors duration-300">
                  {skill.category}
                </span>
              </div>

              {/* Skill Name */}
              <p className="text-primary/80 group-hover:text-primary text-[12px] sm:text-[13px] font-bold tracking-[0.1em] uppercase mb-3 transition-colors duration-300">
                {skill.name}
              </p>

              {/* Progress bar */}
              <div className="relative w-full h-[2px] bg-white/[0.06] overflow-hidden">
                <div
                  className="progress-fill absolute top-0 left-0 h-full bg-accent"
                  data-pct={skill.pct}
                  style={{ width: "0%", boxShadow: "0 0 8px rgba(34,211,238,0.5)" }}
                />
              </div>

              {/* Percentage */}
              <p className="mt-2 text-right text-accent/50 group-hover:text-accent text-[10px] tracking-[0.15em] font-bold transition-colors duration-300">
                {skill.pct}%
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
