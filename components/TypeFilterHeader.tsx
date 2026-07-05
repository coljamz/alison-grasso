"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectType } from "@/data/projects";

interface TypeFilterHeaderProps {
  types: ProjectType[];
  active: ProjectType | "All";
  onChange: (value: ProjectType | "All") => void;
}

export default function TypeFilterHeader({
  types,
  active,
  onChange,
}: TypeFilterHeaderProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const options: (ProjectType | "All")[] = ["All", ...types];

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 text-[#ededed] hover:text-accent transition-colors"
      >
        <span>TYPE</span>
        <span
          className="text-[10px] transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          &#9662;
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-40 mt-2 w-44 border border-line bg-black py-1 shadow-[0_20px_40px_rgba(0,0,0,0.85)]">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className={`block w-full px-3 py-2 text-left text-xs tracking-[0.05em] transition-colors ${
                active === option
                  ? "bg-accent/15 text-accent"
                  : "text-[#ededed]/80 hover:bg-white/5 hover:text-accent"
              }`}
            >
              {option === "All" ? "ALL" : option.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
