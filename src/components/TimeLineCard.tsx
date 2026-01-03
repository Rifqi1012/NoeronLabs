type TimelineItem = {
  title: string;
  desc: string;
  side?: "left" | "right";
};

type TimelineProps = {
  items: TimelineItem[];
};

function TimelineCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div
      className="
        max-w-md rounded-2xl overflow-hidden
        bg-white/5 backdrop-blur-xl
        border border-white/10
        shadow-[0_12px_40px_rgba(0,0,0,0.45)]
      "
    >
      <div className="px-6 py-4 border-b border-white/10 bg-white/5">
        <h3 className="text-white font-semibold">{title}</h3>
      </div>
      <div className="px-6 py-8">
        <p className="text-white/90 font-medium leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <section className="relative w-full py-10">
      {/* CENTER LINE */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-px bg-primary-light/60" />

      {/* ITEMS */}
      <div className="relative z-10 flex flex-col gap-16">
        {items.map((item, index) => {
          const side = item.side ?? (index % 2 === 0 ? "left" : "right");

          return (
            <div
              key={index}
              className="
                relative grid
                grid-cols-1
                md:grid-cols-[1fr_auto_1fr]
                items-start
              "
            >
              {/* LEFT COLUMN */}
              <div className="flex justify-end pr-8">
                {side === "left" && (
                  <TimelineCard title={item.title} desc={item.desc} />
                )}
              </div>

              {/* CENTER DOT */}
              <div className="relative flex justify-center">
                <span className="mt-6 h-3 w-3 rounded-full bg-primary-light shadow-[0_0_14px_rgba(187,47,185,0.8)]" />
              </div>

              {/* RIGHT COLUMN */}
              <div className="flex justify-start pl-8">
                {side === "right" && (
                  <TimelineCard title={item.title} desc={item.desc} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
