import { useMemo, useState } from "react";

export type AccordionItem = {
  id?: string;
  title: React.ReactNode;
  content: React.ReactNode; // bisa <ul>, <ol>, <div>, apa saja
  defaultOpen?: boolean;
};

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
  allowMultiple?: boolean; // true = bisa buka lebih dari 1
};

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={[
        "h-5 w-5 text-white/70 transition-transform duration-300",
        open ? "rotate-180" : "rotate-0",
      ].join(" ")}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Accordion({
  items,
  className = "",
  allowMultiple = false,
}: AccordionProps) {
  const initialOpen = useMemo(() => {
    const openIds = items
      .map((it, idx) => ({ id: it.id ?? String(idx), open: !!it.defaultOpen }))
      .filter((x) => x.open)
      .map((x) => x.id);

    return new Set(openIds);
  }, [items]);

  const [openSet, setOpenSet] = useState<Set<string>>(initialOpen);

  const toggle = (id: string) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      const isOpen = next.has(id);

      if (allowMultiple) {
        isOpen ? next.delete(id) : next.add(id);
        return next;
      }

      // single-open
      if (isOpen) return new Set();
      return new Set([id]);
    });
  };

  return (
    <div className={["w-full space-y-4", className].join(" ")}>
      {items.map((it, idx) => {
        const id = it.id ?? String(idx);
        const open = openSet.has(id);

        return (
          <div
            key={id}
            className="
              rounded-3xl
              bg-white/5 backdrop-blur-xl
              border border-white/10
              shadow-[0_10px_40px_rgba(0,0,0,0.45)]
              overflow-hidden
            "
          >
            <button
              type="button"
              onClick={() => toggle(id)}
              aria-expanded={open}
              className="
                w-full flex items-center justify-between gap-4
                px-6 py-5 text-left
                transition-colors duration-300
                hover:bg-white/5
              "
            >
              <div className="text-white font-medium text-lg">{it.title}</div>
              <Chevron open={open} />
            </button>

            {/* BODY (smooth + bouncy) */}
            <div
              className={[
                "grid transition-all",
                // bouncy-ish ease
                "duration-500 ease-[cubic-bezier(0.18,0.89,0.32,1.35)]",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              ].join(" ")}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-6 text-white/80 leading-relaxed">
                  {it.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
