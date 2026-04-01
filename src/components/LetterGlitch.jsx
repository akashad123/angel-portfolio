// import { useRef, useEffect } from "react";

// export default function LetterGlitch({
//   glitchColors = ["#0ea5e9", "#22d3ee", "#1e293b"],
//   className = "",
//   glitchSpeed = 80,
//   centerVignette = false,
//   outerVignette = true,
//   smooth = true,
//   characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*"
// }) {
//   const canvasRef = useRef(null);
//   const animationRef = useRef(null);
//   const letters = useRef([]);
//   const grid = useRef({ columns: 0, rows: 0 });
//   const ctxRef = useRef(null);
//   const lastTime = useRef(Date.now());

//   const fontSize = 16;
//   const charWidth = 10;
//   const charHeight = 20;

//   const getRandomChar = () =>
//     characters[Math.floor(Math.random() * characters.length)];

//   const getRandomColor = () =>
//     glitchColors[Math.floor(Math.random() * glitchColors.length)];

//   const calculateGrid = (w, h) => ({
//     columns: Math.ceil(w / charWidth),
//     rows: Math.ceil(h / charHeight),
//   });

//   const initLetters = (columns, rows) => {
//     grid.current = { columns, rows };
//     letters.current = Array.from({ length: columns * rows }, () => ({
//       char: getRandomChar(),
//       color: getRandomColor(),
//     }));
//   };

//   const resize = () => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const parent = canvas.parentElement;
//     const rect = parent.getBoundingClientRect();
//     const dpr = window.devicePixelRatio || 1;

//     canvas.width = rect.width * dpr;
//     canvas.height = rect.height * dpr;

//     canvas.style.width = rect.width + "px";
//     canvas.style.height = rect.height + "px";

//     const ctx = ctxRef.current;
//     ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

//     const { columns, rows } = calculateGrid(rect.width, rect.height);
//     initLetters(columns, rows);
//     draw();
//   };

//   const draw = () => {
//     const ctx = ctxRef.current;
//     const canvas = canvasRef.current;
//     if (!ctx || !canvas) return;

//     const rect = canvas.getBoundingClientRect();
//     ctx.clearRect(0, 0, rect.width, rect.height);

//     ctx.font = `${fontSize}px monospace`;
//     ctx.textBaseline = "top";

//     letters.current.forEach((l, i) => {
//       const x = (i % grid.current.columns) * charWidth;
//       const y = Math.floor(i / grid.current.columns) * charHeight;
//       ctx.fillStyle = l.color;
//       ctx.fillText(l.char, x, y);
//     });
//   };

//   const update = () => {
//     const count = Math.floor(letters.current.length * 0.05);

//     for (let i = 0; i < count; i++) {
//       const index = Math.floor(Math.random() * letters.current.length);
//       letters.current[index].char = getRandomChar();
//       letters.current[index].color = getRandomColor();
//     }
//   };

//   const animate = () => {
//     const now = Date.now();

//     if (now - lastTime.current > glitchSpeed) {
//       update();
//       draw();
//       lastTime.current = now;
//     }

//     animationRef.current = requestAnimationFrame(animate);
//   };

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     ctxRef.current = canvas.getContext("2d");

//     resize();
//     animate();

//     window.addEventListener("resize", resize);

//     return () => {
//       cancelAnimationFrame(animationRef.current);
//       window.removeEventListener("resize", resize);
//     };
//   }, []);

//   return (
//     <div className={`relative w-full h-full ${className}`}>
//       <canvas ref={canvasRef} className="w-full h-full" />

//       {outerVignette && (
//         <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_60%,black_100%)] pointer-events-none" />
//       )}

//       {centerVignette && (
//         <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.7)_0%,transparent_60%)] pointer-events-none" />
//       )}
//     </div>
//   );
// }