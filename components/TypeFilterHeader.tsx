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
    <div ref={ref} className="relative inline-block font-[family-name:var(--font-shippori)]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex items-center gap-1.5 text-[#ededed] transition-opacity hover:opacity-70"
      >
        <span>TYPE</span>
        <span
          className="text-[9px] transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          &#9662;
        </span>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 top-full z-40 mt-2 w-48 border border-[#ededed]/25 bg-black py-1 shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
        >
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={active === option}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className={`block w-full px-4 py-3 text-left text-[11px] tracking-[0.1em] transition-colors sm:text-xs ${
                active === option
                  ? "text-[#ededed]"
                  : "text-[#ededed]/60 hover:text-[#ededed]"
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
