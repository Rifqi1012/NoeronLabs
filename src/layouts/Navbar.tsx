import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

type Item = { to: string; label: string; end?: boolean };

const items: Item[] = [
  { to: "/", label: "Home" },
  { to: "/layanan", label: "Layanan" },
  { to: "/portfolio", label: "portfolio" },
  { to: "/faq", label: "FAQ" },
  { to: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed top-6 inset-x-0 z-50 px-4">
        <nav
          className="
            mx-auto w-full max-w-5xl
            rounded-full
            bg-white/5 backdrop-blur-xl
            border border-white/10
            shadow-[0_10px_40px_rgba(0,0,0,0.45)]
            px-4 sm:px-6
          "
        >
          <div className="flex items-center justify-between py-1">
            <NavLink
              to="/"
              className="font-medium text-white text-2xl sm:text-3xl"
            >
              Noeron
            </NavLink>

            <div className="hidden md:flex items-center gap-2">
              {items.map((it) => (
                <NavLink
                  key={it.to}
                  to={it.to}
                  end={it.end}
                  className="group px-3 py-2"
                >
                  {({ isActive }) => (
                    <span className="relative inline-flex flex-col items-center">
                      <span
                        className={`transition-colors font-light text-lg duration-300 ${
                          isActive
                            ? "text-primary-light"
                            : "text-white group-hover:text-primary-light"
                        }`}
                      >
                        {it.label}
                      </span>

                      <span
                        className={[
                          "mt-1 flex items-center gap-1 transition-all duration-300",
                          isActive
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0",
                        ].join(" ")}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-linear-to-b from-[#A100FF] to-[#E70AFF] shadow-[0_0_12px_rgba(255,255,255,0.35)]" />
                        <span className="h-1 w-6 rounded-full bg-linear-to-b from-[#A100FF] to-[#E70AFF] shadow-[0_0_18px_rgba(255,255,255,0.25)]" />
                      </span>
                    </span>
                  )}
                </NavLink>
              ))}
            </div>

            {/* HAMBURGER (mobile) */}
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="
                md:hidden inline-flex items-center justify-center
                h-10 w-10 rounded-full
                border border-white/10 bg-white/5
                text-white hover:bg-white/10 transition
              "
            >
              <span className="block h-0.5 w-5 bg-white relative">
                <span className="absolute -top-2 left-0 h-0.5 w-5 bg-white" />
                <span className="absolute top-2 left-0 h-0.5 w-5 bg-white" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* MOBILE OVERLAY */}
      <div
        className={[
          "fixed inset-0 z-60 md:hidden transition",
          open ? "pointer-events-auto" : "pointer-events-none",
        ].join(" ")}
      >
        <div
          onClick={() => setOpen(false)}
          className={[
            "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-200",
            open ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
        <div
          className={[
            "absolute top-4 left-4 right-4",
            "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl",
            "shadow-[0_20px_80px_rgba(0,0,0,0.65)]",
            "p-4",
            "transition-all duration-200",
            open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2",
          ].join(" ")}
        >
          <div className="flex items-center justify-between">
            <span className="text-white text-2xl font-medium">Noeron</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="h-11 w-11 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition text-white text-xl"
            >
              ✕
            </button>
          </div>

          <div className="mt-4 space-y-2">
            {items.map((it) => (
              <NavLink key={it.to} to={it.to} end={it.end} className="block">
                {({ isActive }) => (
                  <div
                    className={[
                      "flex items-center justify-between rounded-2xl px-4 py-4",
                      "border border-transparent",
                      "transition",
                      isActive
                        ? "bg-white/10 border-white/10"
                        : "hover:bg-white/10",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "text-lg font-light",
                        isActive ? "text-primary-light" : "text-white",
                      ].join(" ")}
                    >
                      {it.label}
                    </span>

                    <span
                      className={[
                        "flex items-center gap-1 transition-all duration-200",
                        isActive ? "opacity-100" : "opacity-60",
                      ].join(" ")}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-linear-to-b from-[#A100FF] to-[#E70AFF] shadow-[0_0_12px_rgba(255,255,255,0.35)]" />
                      <span className="h-1 w-6 rounded-full bg-linear-to-b from-[#A100FF] to-[#E70AFF] shadow-[0_0_18px_rgba(255,255,255,0.25)]" />
                    </span>
                  </div>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
