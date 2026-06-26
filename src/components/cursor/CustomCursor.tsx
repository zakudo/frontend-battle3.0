"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    document.body.style.cursor = "none";

    return () => {
      window.removeEventListener("mousemove", move);
      document.body.style.cursor = "default";
    };
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-[9999] h-5 w-5 rounded-full border border-[#3cff7c] bg-[#3cff7c]/20 backdrop-blur-md transition-transform duration-150"
      style={{
        left: pos.x - 10,
        top: pos.y - 10,
      }}
    />
  );
}