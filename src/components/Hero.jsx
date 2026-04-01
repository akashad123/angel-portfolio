import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const angelRef = useRef(null);
  const roleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;

      const angelX = isMobile ? -200 : -500;
      const angelY = isMobile ? -120 : -300;
      const roleX = isMobile ? 120 : 300;

      // SCROLL ANIMATION
      gsap.to(angelRef.current, {
        x: angelX * 0.8,
        y: angelY * 0.8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=120%",
          scrub: true,
        },
      });

      gsap.to(roleRef.current, {
        x: roleX * 3,
        opacity: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=120%",
          scrub: true,
        },
      });

      // FADE EFFECTS
      gsap.to(".thrissur", {
        opacity: 0,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=100%",
          scrub: true,
        },
      });

      gsap.to(".bottom-line", {
        opacity: 0,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=100%",
          scrub: true,
        },
      });

      // INITIAL LOAD
      gsap.from(angelRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(roleRef.current, {
        opacity: 0,
        delay: 0.4,
        duration: 1,
      });

      // LETTER HOVER
      const letters = document.querySelectorAll(".letter");

      letters.forEach((letter) => {
        letter.addEventListener("mouseenter", () => {
          gsap.to(letter, {
            y: -12,
            duration: 0.25,
            ease: "power3.out",
          });
        });

        letter.addEventListener("mouseleave", () => {
          gsap.to(letter, {
            y: 0,
            duration: 0.25,
            ease: "power3.out",
          });
        });
      });

    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero relative h-screen bg-bg overflow-hidden">
      <div className="absolute inset-0 px-[4vw]">

        {/* TEXT BLOCK */}
        <div
          ref={angelRef}
          className="group absolute top-[22vh] sm:top-[20vh] leading-[0.85]"
        >

          {/* ANGEL */}
          <h1 className="font-serif text-[clamp(64px,12vw,220px)] font-[800] tracking-[-0.04em] leading-[0.85] text-primary uppercase flex gap-[0.02em]">
            {"ANGEL".split("").map((char, i) => (
              <span
                key={i}
                className="letter inline-block transition-colors duration-300 group-hover:text-accent hover:!text-white cursor-pointer"
              >
                {char}
              </span>
            ))}
          </h1>

          {/* ROLE */}
          <div
            ref={roleRef}
            className="mt-[2vw] font-serif text-[clamp(40px,6vw,80px)] tracking-[-0.02em] leading-[0.9] uppercase text-accent group-hover:text-primary hover:!text-white transition-colors duration-300 font-[700] cursor-pointer"
          >
            <span className="block">CYBER SECURITY</span>
            <span className="block">ANALYST</span>
          </div>

          {/* CTA BUTTONS */}
          <div className="hero-cta mt-[3vw] flex flex-wrap gap-4 items-center">
            <a
              href="#projects"
              className="group/btn relative inline-flex items-center gap-3 px-7 py-3 border border-accent text-accent text-[11px] font-bold tracking-[0.25em] uppercase overflow-hidden transition-all duration-400 hover:text-bg"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              <span className="absolute inset-0 bg-accent translate-x-[-101%] group-hover/btn:translate-x-0 transition-transform duration-400 ease-out" />
              <span className="relative z-10">VIEW PROJECTS</span>
              <span className="relative z-10 text-[14px]">→</span>
            </a>
            <a
              href="mailto:angelrameshan2004@gmail.com"
              className="group/btn2 relative inline-flex items-center gap-3 px-7 py-3 border border-primary/30 text-primary/60 text-[11px] font-bold tracking-[0.25em] uppercase overflow-hidden transition-all duration-400 hover:text-bg hover:border-primary"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              <span className="absolute inset-0 bg-primary translate-x-[-101%] group-hover/btn2:translate-x-0 transition-transform duration-400 ease-out" />
              <span className="relative z-10">CONTACT ME</span>
              <span className="relative z-10 text-[14px]">↗</span>
            </a>
          </div>
        </div>

        {/* LOCATION */}
        <div className="thrissur absolute bottom-[5vh] left-[4vw] text-[12px] sm:text-[13px] text-accent opacity-70 tracking-[0.25em]">
          KANNUR
        </div>

        {/* 🔥 GLOWING LINE (ALIGNED LIKE FOOTER) */}
        <div
          className="bottom-line absolute bottom-[10vh] left-[4vw] w-[calc(100%-8vw)] h-[1.5px] bg-accent opacity-80"
          style={{
            boxShadow:
              "0 0 8px var(--accent-primary), 0 0 16px rgba(34, 211, 238, 0.3)",
          }}
        />

      </div>
    </section>
  );
}