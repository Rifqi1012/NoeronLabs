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
        w-full max-w-md rounded-2xl overflow-hidden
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
      <div className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 h-full w-px bg-primary-main/60" />
      <div className="md:hidden absolute left-1/2 top-0 -translate-x-1/2 h-full w-px bg-primary-main/60" />
      <div className="relative z-10 flex flex-col gap-16">
        {items.map((item, index) => {
          const side = item.side ?? (index % 2 === 0 ? "left" : "right");

          return (
            <div
              key={index}
              className="
                relative
                grid
                grid-cols-1
                md:grid-cols-[1fr_auto_1fr]
                items-start
              "
            >
              <div className="md:hidden absolute left-1/2 -translate-x-1/2 -top-6 z-20">
                <span className="h-3 w-3 block rounded-full bg-primary-main shadow-[0_0_14px_rgba(187,47,185,0.8)]" />
              </div>

              <div className="hidden md:flex justify-end pr-8">
                {side === "left" && (
                  <TimelineCard title={item.title} desc={item.desc} />
                )}
              </div>

              <div className="hidden md:flex relative justify-center">
                <span className="mt-6 h-3 w-3 rounded-full bg-primary-main shadow-[0_0_14px_rgba(187,47,185,0.8)]" />
              </div>

              <div className="hidden md:flex justify-start pl-8">
                {side === "right" && (
                  <TimelineCard title={item.title} desc={item.desc} />
                )}
              </div>

              <div className="md:hidden w-full flex justify-center px-4">
                <TimelineCard title={item.title} desc={item.desc} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
