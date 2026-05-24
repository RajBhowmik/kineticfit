import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const dotRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;

    const handleMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const lerp = (a, b, t) => a + (b - a) * t;

    const animate = () => {
      pos.current.x = lerp(pos.current.x, target.current.x, 0.12);
      pos.current.y = lerp(pos.current.y, target.current.y, 0.12);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 10}px, ${pos.current.y - 10}px)`;
      }
      raf.current = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handleMove);
    raf.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      className="fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none z-[9999] opacity-40"
      style={{
        background: "var(--brand)",
        filter: "blur(4px)",
        boxShadow: "var(--shadow-clay-sm, 2px 2px 6px rgba(0,0,0,0.08), -2px -2px 6px rgba(255,255,255,0.7))",
        transition: "opacity 0.6s var(--ease-hover)",
      }}
    />
  );
}