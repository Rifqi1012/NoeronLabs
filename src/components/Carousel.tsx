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
      : "opacity-100 translate-x-0";

  return (
    <section className={["relative w-full", className].join(" ")}>
      <button
        type="button"
        onClick={() => go("prev")}
        aria-label="Previous"
        className="
          hidden md:flex
          absolute left-4 top-1/2 -translate-y-1/2 z-20
          h-16 w-16 rounded-full
          border border-primary-main
          bg-white/5 backdrop-blur
          text-primary-main
          items-center justify-center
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
          hidden md:flex
          absolute right-4 top-1/2 -translate-y-1/2 z-20
          h-16 w-16 rounded-full
          border border-primary-main
          bg-white/5 backdrop-blur
          text-primary-main
          items-center justify-center
          transition hover:bg-white/10
        "
      >
        <IconChevronRight />
      </button>

      <div className="px-4 md:px-0">
        <div
          className="
            mx-auto
            w-[min(1000px,100%)]
            rounded-[32px]
            border border-primary-main/35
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
              "relative z-10 flex flex-col md:grid md:grid-cols-[260px_1fr]",
              "gap-6 md:gap-8",
              "px-6 py-8 md:px-10 md:py-12",
              "text-center md:text-left",
              "transition-all duration-200 ease-out will-change-transform",
              motionClass,
            ].join(" ")}
          >
            <div className="flex justify-center md:justify-start md:items-center">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white tracking-wide">
                {active.title}
              </h2>
            </div>

            <div className="self-center text-white/90 text-base sm:text-lg md:text-xl">
              {Array.isArray(active.description) ? (
                <ol className="list-decimal pl-6 md:pl-6 space-y-2 text-left md:text-left">
                  {active.description.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="leading-relaxed">{active.description}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex md:hidden items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go("prev")}
          aria-label="Previous"
          className="
            h-12 w-12 rounded-full
            border border-primary-main
            bg-white/5 backdrop-blur
            text-primary-main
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
            h-12 w-12 rounded-full
            border border-primary-main
            bg-white/5 backdrop-blur
            text-primary-main
            flex items-center justify-center
            transition hover:bg-white/10
          "
        >
          <IconChevronRight />
        </button>
      </div>

      <div className="mt-4 md:mt-6 flex justify-center gap-2">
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
