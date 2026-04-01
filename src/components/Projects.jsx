import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;
      const panels = gsap.utils.toArray(".project-panel");
      const heading = sectionRef.current.querySelector(".project-heading");

      if (!isMobile) {
        // HORIZONTAL SCROLL PIN
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => "+=" + (containerRef.current.scrollWidth - window.innerWidth),
            scrub: 1,
            pin: true,
            anticipatePin: 1
          },
        });

        // Horizontal timeline movement ONLY
        tl.to(containerRef.current, {
          x: () => -(containerRef.current.scrollWidth - window.innerWidth),
          ease: "none",
        }, 0);

        // Heading Parallax Drift (Horizontal ONLY)
        if (heading) {
          tl.to(heading, {
            x: () => -(containerRef.current.scrollWidth - window.innerWidth) * 0.15,
            ease: "none",
          }, 0);
        }

        // Per-project animations
        panels.forEach((panel) => {
          const content = panel.querySelector(".project-content");
          const tags = panel.querySelectorAll(".project-tag");
          const bgWord = panel.querySelector(".bg-word");

          // Fade title/content STRICTLY WITHOUT y coordinates
          gsap.from(content, {
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tl,
              start: "left 75%",
              toggleActions: "play none none reverse",
            },
          });

          // Tag stagger reveal STRICTLY WITHOUT y coordinates
          gsap.from(tags, {
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tl,
              start: "left 75%",
              toggleActions: "play none none reverse",
            },
          });

          // Background Word Parallax Drift (Horizontal ONLY)
          gsap.fromTo(
            bgWord,
            { x: 300 },
            {
              x: -300,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tl,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      } else {
        // MOBILE ONLY: Standard Vertical Stack Animations (NO Y OFFSETS ALLOWED ANYWHERE)
        if (heading) {
          gsap.from(heading, {
            opacity: 0, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 80%" }
          });
        }

        panels.forEach((panel) => {
          const content = panel.querySelector(".project-content");
          const tags = panel.querySelectorAll(".project-tag");
          const bgWord = panel.querySelector(".bg-word");

          gsap.from(content, {
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 80%" },
          });

          gsap.from(tags, {
            opacity: 0,
            stagger: 0.1,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: { trigger: panel, start: "top 80%" },
          });

          gsap.fromTo(
            bgWord,
            { x: 100 },
            {
              x: -100,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-bg overflow-hidden pt-[15vh] md:pt-0">
      
      {/* Huge Dominant Heading */}
      <h2 
        className="
          project-heading
          absolute 
           
          text-accent
          text-[clamp(80px,12vw,220px)]
          font-[800]
          tracking-[-0.03em]
          leading-[0.9]
          uppercase
          pointer-events-none
          opacity-90
          z-0
          will-change-transform
        "
      >
        PROJECTS
      </h2>

      <div
        ref={containerRef}
        className="flex flex-col md:flex-row w-full md:w-max h-auto md:h-screen mt-[5vh] sm:mt-[10vh] will-change-transform relative z-10"
      >
        {projects.map((proj, i) => (
          <div
            key={proj.id}
            className="project-panel relative w-full md:w-screen min-h-[80vh] md:h-screen flex flex-col justify-center overflow-hidden border-b md:border-b-0 md:border-r border-white/5 group translate-y-0"
          >
            {/* Background Parallax Word */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] overflow-hidden">
              <h2 className="bg-word text-[clamp(100px,22vw,400px)] font-[900] uppercase tracking-tighter whitespace-nowrap text-primary translate-y-0 will-change-transform">
                {proj.title}
              </h2>
            </div>

            {/* Content Wrapper */}
            <div className="relative z-10 w-full max-w-[85vw] mx-auto flex flex-col md:flex-row items-start justify-between h-auto md:h-full py-16 md:py-[15vh] translate-y-0">
              
              {/* Left Side: Details */}
              <div className="project-content flex flex-col gap-4 md:gap-5 md:mt-auto max-w-2xl bg-bg/30 md:bg-transparent p-4 md:p-0 rounded-lg md:rounded-none backdrop-blur-sm md:backdrop-blur-none border border-white/5 md:border-none">
                <div>
                  <p className="text-accent text-[9px] sm:text-[10px] tracking-[0.3em] font-bold mb-3 uppercase opacity-80">
                    P. 00{i + 1} // {proj.type}
                  </p>
                  
                  <h3 className="text-primary text-[clamp(28px,5vw,90px)] font-[800] leading-[0.85] tracking-[-0.03em] uppercase mb-4">
                    {proj.title}
                  </h3>
                  
                  <p className="text-accent text-xs sm:text-sm tracking-[0.1em] uppercase font-bold mb-4 opacity-90">
                    {proj.subtitle}
                  </p>
                  
                  <p className="text-primary/60 text-xs sm:text-sm md:text-base mb-4 leading-relaxed font-medium">
                    {proj.description}
                  </p>
                  
                  <ul className="text-primary/50 text-[10px] sm:text-xs md:text-sm space-y-1.5 list-disc pl-4 mb-6 leading-relaxed">
                    {proj.details.map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 md:gap-3 mt-auto">
                  {proj.tech.map((tag, j) => (
                    <span
                      key={j}
                      className="project-tag px-3 py-1.5 md:px-4 md:py-2 border border-primary/15 text-primary/50 text-[9px] md:text-[10px] font-bold tracking-[0.1em] rounded-[2px] uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Side: Links */}
              <div className="flex flex-col gap-4 mt-8 md:mt-0 items-start md:items-end md:mt-auto pointer-events-auto relative z-20">
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase hover:text-accent transition-colors relative"
                >
                  VIEW SOURCE
                  <span className="text-sm md:text-lg leading-none">↗</span>
                </a>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
