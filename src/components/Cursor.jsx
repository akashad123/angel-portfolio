import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    // Use quickTo for highly performant mouse following
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3.out" });

    let isHoveringText = false;

    const onMouseMove = (e) => {
      // Offset by half of cursor width/height (12px / 2 = 6)
      xTo(e.clientX - 6);
      yTo(e.clientY - 6);

      // Simple element detection for hover
      const target = e.target;
      const tagName = target.tagName ? target.tagName.toLowerCase() : "";
      const textTags = ['h1', 'h2', 'h3', 'p', 'span', 'a', 'button'];
      
      const shouldScale = textTags.includes(tagName);

      if (shouldScale && !isHoveringText) {
        gsap.to(cursor, { scale: 3, duration: 0.2 });
        isHoveringText = true;
      } else if (!shouldScale && isHoveringText) {
        gsap.to(cursor, { scale: 1, duration: 0.2 });
        isHoveringText = false;
      }
    };

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-3 h-3 bg-accent rounded-full pointer-events-none z-[100] mix-blend-difference will-change-transform"
      style={{
        transform: "translate3d(0, 0, 0)" // Force hardware acceleration
      }}
    />
  );
}
