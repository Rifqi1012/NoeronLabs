import { useMemo, useState } from "react";

type Slide = {
  title: string;
  description: string | string[];
};

type VisionCarouselProps = {
  slides: Slide[];
  className?: string;
  minHeight?: number;
};

function IconChevronLeft() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconChevronRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Carousel({
  slides,
  className = "",
  minHeight = 260,
}: VisionCarouselProps) {
  const safeSlides = useMemo(() => slides?.filter(Boolean) ?? [], [slides]);

  const [index, setIndex] = useState(0);
  const [anim, setAnim] = useState<{
    phase: "idle" | "out" | "in";
    dir: "next" | "prev";
  }>({ phase: "idle", dir: "next" });

  if (!safeSlides.length) return null;

  const go = (dir: "next" | "prev") => {
    if (anim.phase !== "idle") return;

    setAnim({ phase: "out", dir });

    window.setTimeout(() => {
      setIndex((prev) => {
        const len = safeSlides.length;
        return dir === "next" ? (prev + 1) % len : (prev - 1 + len) % len;
      });

      setAnim({ phase: "in", dir });

      window.setTimeout(() => setAnim({ phase: "idle", dir }), 220);
    }, 220);
  };

  const active = safeSlides[index];

  const motionClass =
    anim.phase === "idle"
      ? "opacity-100 translate-x-0"
      : anim.phase === "out"
      ? anim.dir === "next"
        ? "opacity-0 -translate-x-6"
        : "opacity-0 translate-x-6"
      : // phase === "in"
      anim.dir === "next"
      ? "opacity-100 translate-x-0"
      : "opacity-100 translate-x-0";

  return (
    <section className={["relative w-full", className].join(" ")}>
      <button
        type="button"
        onClick={() => go("prev")}
        aria-label="Previous"
        className="
          absolute left-4 top-1/2 -translate-y-1/2 z-20
          h-16 w-16 rounded-full
          border border-[#7C3AED]
          bg-white/5 backdrop-blur
          text-[#7C3AED]
          flex items-center justify-center
          transition hover:bg-white/10
        "
      >
        <IconChevronLeft />
      </button>

      <button
        type="button"
        onClick={() => go("next")}
        aria-label="Next"
        className="
          absolute right-4 top-1/2 -translate-y-1/2 z-20
          h-16 w-16 rounded-full
          border border-[#7C3AED]
          bg-white/5 backdrop-blur
          text-[#7C3AED]
          flex items-center justify-center
          transition hover:bg-white/10
        "
      >
        <IconChevronRight />
      </button>

      <div
        className="
          mx-auto
          w-[min(1000px,calc(100%-140px))]
          rounded-[32px]
          border border-[#7C3AED]/35
          bg-transparent
          shadow-[0_0_0_1px_rgba(124,58,237,0.12)]
          overflow-hidden
          relative
        "
        style={{ minHeight }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-20 bg-[linear-gradient(110deg,transparent_52%,rgba(0,0,0,1)_52%,rgba(0,0,0,1)_100%)]" />

        <div
          className={[
            "relative z-10 grid grid-cols-1 md:grid-cols-[260px_1fr] items-center gap-8 px-10 py-12",
            "transition-all duration-200 ease-out will-change-transform",
            motionClass,
          ].join(" ")}
        >
          <div className="flex md:items-center">
            <h2 className="text-5xl md:text-6xl font-semibold text-white tracking-wide">
              {active.title}
            </h2>
          </div>

          <div className="self-center text-white/90 text-lg md:text-xl">
            {Array.isArray(active.description) ? (
              <ul className="list-decimal pl-6 space-y-2">
                {active.description.map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="leading-relaxed">{active.description}</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {safeSlides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={[
              "h-2 rounded-full transition-all",
              i === index
                ? "w-8 bg-white/80"
                : "w-2 bg-white/30 hover:bg-white/50",
            ].join(" ")}
          />
        ))}
      </div>
    </section>
  );
}
