import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollText() {
  const sectionRef = useRef(null);

  const text = [
    "THINK LIKE AN ATTACKER.",
    "DEFEND LIKE AN ANALYST.",
    "SECURE WHAT MATTERS.",
    "TRUST NOTHING.",
  ];

  useEffect(() => {
    // Completely isolated scope targeting ONLY element descendants of sectionRef
    const ctx = gsap.context(() => {
      const words = sectionRef.current.querySelectorAll(".scroll-word");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=400%",
          scrub: true,
          pin: true,
        },
      });

      words.forEach((word) => {
        tl.to(word, {
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.3,
          ease: "none",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen bg-bg flex items-center"
    >
      <div className="px-[4vw]">
        <h2
          className="
            text-[clamp(36px,5.5vw,110px)]
            font-[800]
            leading-[1]
            tracking-[-0.02em]
            uppercase
            text-primary
            max-w-[85%]
          "
        >
          {text.map((line, i) => (
            <div key={i} className="block">
              {line.split(" ").map((word, j) => (
                <span
                  key={j}
                  className="
                    scroll-word
                    inline-block 
                    mr-[0.4em] 
                    opacity-[0.05] 
                    blur-[10px]
                    will-change-transform
                  "
                  style={{
                    /* Force initial styles strictly bypassing any generic classes */
                    opacity: 0.05,
                    filter: "blur(10px)"
                  }}
                >
                  {word}
                </span>
              ))}
            </div>
          ))}
        </h2>
      </div>
    </section>
  );
}