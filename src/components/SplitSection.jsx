import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function SplitSection() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const dividerRef = useRef(null);

  const buildContent = [
    { label: "LANGS", value: portfolioData.build.langs.join(" · ") },
    { label: "FRONT", value: portfolioData.build.front.join(" · ") },
    { label: "BACK", value: portfolioData.build.back.join(" · ") },
    { label: "SECURITY", value: portfolioData.build.security.join(" · ") },
    { label: "DATA", value: portfolioData.build.data.join(" · ") },
    { label: "TOOLS", value: portfolioData.build.tools.join(" · ") },
    { label: "DEPLOY", value: portfolioData.build.deploy.join(" · ") }
  ];

  const cultureContent = [
    // { label: "SOUND", value: portfolioData.culture.sound.join(" · ") },
    { label: "FOCUS", value: portfolioData.culture.focus.join(" · ") },
    { label: "LEARN", value: portfolioData.culture.learn.join(" · ") },
    { label: "READ", value: portfolioData.culture.read.join(" · ") },
    { label: "BUILD", value: portfolioData.culture.build.join(" · ") },
    { label: "MINDSET", value: portfolioData.culture.mindset.join(" · ") },
    { label: "CITY", value: portfolioData.culture.city },
    { label: "NOW", value: portfolioData.culture.now }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=250%", // Extended for comfortable scrub timing
          scrub: 1, // Smooth scrub
          pin: true,
        },
      });

      // 1. Center Line Grows top to bottom
      tl.fromTo(
        dividerRef.current,
        { scaleY: 0, transformOrigin: "top center" },
        { scaleY: 1, duration: 2, ease: "none" },
        0 // Start immediately
      );

      const leftHeadings = leftRef.current.querySelectorAll(".section-heading");
      const rightHeadings = rightRef.current.querySelectorAll(".section-heading");
      const leftRows = leftRef.current.querySelectorAll(".timeline-item");
      const rightRows = rightRef.current.querySelectorAll(".timeline-item");

      // Set initial styles for rows so they are ready for scrub
      gsap.set([leftRows, rightRows], { opacity: 0, y: 60, filter: "blur(8px)" });

      // 2. Headings reveal first
      tl.fromTo(
        [leftHeadings, rightHeadings],
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: "power2.out" },
        0
      );

      // 3. Timeline Items reveal sequentially as user scrolls
      // Left side (Slightly slower relative pace)
      tl.to(
        leftRows,
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.15,
          duration: 1,
          ease: "power2.out",
        },
        0.3 // Delay after heading
      );

      // Right side (Slightly faster relative pace)
      tl.to(
        rightRows,
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.1,
          duration: 0.8,
          ease: "power2.out",
        },
        0.4 // Delay slightly more than left to offset the start
      );

      // 4. Subtle Parallax Drift applied continuously over the whole scrub
      tl.to(leftRef.current, { y: -30, duration: 2.5, ease: "none" }, 0);
      tl.to(rightRef.current, { y: -80, duration: 2.5, ease: "none" }, 0);

      // Buffer at the end to keep items visible before unpinning
      tl.to({}, { duration: 0.2 });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen bg-bg text-primary flex flex-col md:flex-row overflow-hidden uppercase font-sans"
    >
      {/* Subtle edge blur overlay */}
      <div className="absolute inset-0 bg-bg [mask-image:radial-gradient(circle_at_center,transparent_0%,black_150%)] pointer-events-none z-0 opacity-80 hidden md:block" />

      {/* Vertical Timeline Divider Line */}
      {/* On mobile: left side. On desktop: center */}
      <div 
        ref={dividerRef}
        className="absolute top-0 left-[6vw] md:left-1/2 w-[1px] h-full bg-accent z-20 will-change-transform opacity-60"
      />

      {/* LEFT COLUMN */}
      <div className="relative z-10 flex-1 flex flex-col justify-center pl-[12vw] pr-[6vw] md:px-[6vw] lg:px-[8vw] py-16 md:py-0">
        <div ref={leftRef} className="flex flex-col h-full md:h-auto justify-center">
          {/* Heading */}
          <div className="section-heading mb-4 sm:mb-8 will-change-[transform,opacity]">
            <p className="text-primary/40 text-[9px] sm:text-[10px] tracking-[0.3em] font-medium mb-2 sm:mb-4">
              / WHO AM I / P. 003
            </p>
            <h2 className="text-[clamp(28px,4vw,64px)] font-[800] leading-[0.85] tracking-[-0.02em]">
              WHAT I BUILD
            </h2>
          </div>
          
          {/* Rows */}
          <div className="flex flex-col will-change-[transform,opacity,filter]">
            {buildContent.map((item, index) => (
              <div 
                key={index} 
                data-magnetic 
                className="timeline-item group cursor-pointer flex flex-col xl:flex-row xl:items-baseline gap-0 xl:gap-6 py-2 sm:py-3 border-b border-white/5 last:border-0 transition-transform duration-[400ms] ease-out hover:translate-x-[5px]"
              >
                <span className="text-accent opacity-70 group-hover:opacity-100 transition-opacity duration-300 text-[9px] sm:text-[11px] tracking-[0.2em] font-bold w-16 sm:w-20 shrink-0">
                  {item.label}
                </span>
                <span className="text-primary/50 group-hover:text-primary transition-colors duration-300 text-[10px] sm:text-xs tracking-widest font-semibold uppercase mt-1 xl:mt-0">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="relative z-10 flex-1 flex flex-col justify-center pl-[12vw] pr-[6vw] md:px-[6vw] lg:px-[8vw] pb-16 pt-4 md:py-0">
        <div ref={rightRef} className="flex flex-col h-full md:h-auto justify-center">
          {/* Heading */}
          <div className="section-heading mb-4 sm:mb-8 will-change-[transform,opacity]">
            <p className="text-primary/40 text-[9px] sm:text-[10px] tracking-[0.3em] font-medium mb-2 sm:mb-4">
              THE CULTURE
            </p>
            <h2 className="text-[clamp(28px,4vw,64px)] font-[800] leading-[0.85] tracking-[-0.02em]">
              WHAT MOVES ME
            </h2>
          </div>
          
          {/* Rows */}
          <div className="flex flex-col will-change-[transform,opacity,filter]">
            {cultureContent.map((item, index) => (
              <div 
                key={index} 
                data-magnetic 
                className="timeline-item group cursor-pointer flex flex-col xl:flex-row xl:items-baseline gap-0 xl:gap-6 py-2 sm:py-3 border-b border-white/5 last:border-0 transition-transform duration-[400ms] ease-out hover:translate-x-[5px]"
              >
                <span className="text-accent opacity-70 group-hover:opacity-100 transition-opacity duration-300 text-[9px] sm:text-[11px] tracking-[0.2em] font-bold w-16 sm:w-20 shrink-0">
                  {item.label}
                </span>
                <span className="text-primary/50 group-hover:text-primary transition-colors duration-300 text-[10px] sm:text-xs tracking-widest font-semibold uppercase mt-1 xl:mt-0">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
