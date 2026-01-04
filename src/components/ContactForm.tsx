import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import contact from "../assets/vector/contact.svg";
type AlertState = null | {
  type: "success" | "error";
  title: string;
  message: string;
};

function ModalAlert({
  open,
  onClose,
  icon,
  title,
  message,
  type,
}: {
  open: boolean;
  onClose: () => void;
  icon?: React.ReactNode;
  title: string;
  message: string;
  type: "success" | "error";
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-999 flex items-center justify-center p-4">
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        aria-label="Close alert"
      />

      <div
        role="dialog"
        aria-modal="true"
        className="
          relative z-10 w-full max-w-md
          rounded-3xl
          border border-white/10
          bg-white/5 backdrop-blur-xl
          shadow-[0_25px_80px_rgba(0,0,0,0.6)]
          p-6
          animate-[pop_180ms_ease-out]
        "
      >
        <div className="flex items-center gap-4">
          <div
            className={[
              "h-14 w-14 rounded-2xl flex items-center justify-center",
              type === "success"
                ? "bg-emerald-500/10 border border-emerald-500/20"
                : "bg-red-500/10 border border-red-500/20",
            ].join(" ")}
          >
            {icon ? (
              <div className="h-8 w-8">{icon}</div>
            ) : (
              <span
                className={[
                  "text-2xl font-bold",
                  type === "success" ? "text-emerald-400" : "text-red-400",
                ].join(" ")}
              >
                {type === "success" ? "✓" : "!"}
              </span>
            )}
          </div>

          <div className="flex-1">
            <h3 className="text-white text-xl font-semibold">{title}</h3>
            <p className="text-white/70 mt-1">{message}</p>
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="
              rounded-full px-5 py-2.5
              border border-primary-main/70 text-primary-main
              hover:bg-primary-main hover:text-black
              transition-all duration-300
            "
          >
            OK
          </button>
        </div>
      </div>

      <style>
        {`
          @keyframes pop {
            from { transform: translateY(8px) scale(0.98); opacity: 0; }
            to   { transform: translateY(0) scale(1); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<AlertState>(null);

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const [botField, setBotField] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botField.trim().length > 0) return;
    if (!formRef.current) return;

    try {
      setLoading(true);

      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });

      formRef.current.reset();
      setAlert({
        type: "success",
        title: "Berhasil terkirim!",
        message: "Pesan kamu sudah masuk. Tim Noeron akan balas secepatnya.",
      });
    } catch (err) {
      console.error(err);
      setAlert({
        type: "error",
        title: "Gagal mengirim",
        message: "Coba lagi beberapa saat atau cek koneksi kamu.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        className="
          w-full max-w-5xl mx-auto
          rounded-3xl
          bg-white/5 backdrop-blur-xl
          border border-primary-main/50
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
          overflow-hidden
          grid grid-cols-1 lg:grid-cols-2 gap-8
          items-stretch
        "
      >
        <form
          ref={formRef}
          onSubmit={onSubmit}
          className="
            w-full
            rounded-3xl
            p-6 space-y-4
          "
        >
          <div>
            <label className="text-white/80 text-sm">Nama</label>
            <input
              name="name"
              required
              className="
                mt-2 w-full rounded-2xl bg-black/30
                border border-primary-main/50 px-4 py-3 text-white
                outline-none focus:border-primary-main/70
              "
              placeholder="Nama kamu"
            />
          </div>

          <div>
            <label className="text-white/80 text-sm">Email</label>
            <input
              name="email"
              type="email"
              required
              className="
                mt-2 w-full rounded-2xl bg-black/30
                border border-primary-main/50 px-4 py-3 text-white
                outline-none focus:border-primary-main/70
              "
              placeholder="email@contoh.com"
            />
          </div>

          <div>
            <label className="text-white/80 text-sm">Pesan</label>
            <textarea
              name="message"
              required
              rows={6}
              className="
                mt-2 w-full rounded-2xl bg-black/30
                border border-primary-main/50 px-4 py-3 text-white
                outline-none focus:border-primary-main/70
              "
              placeholder="Ceritakan kebutuhan kamu..."
            />
          </div>

          <input type="hidden" name="title" value="Contact Form - Noeron" />

          <input
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <button
            type="submit"
            disabled={loading}
            className="
              w-full rounded-full px-6 py-3 font-medium
              border border-primary-main text-primary-main
              transition-all duration-300
              hover:bg-primary-main hover:text-black
              disabled:opacity-60 disabled:cursor-not-allowed
            "
          >
            {loading ? "Mengirim..." : "Kirim Pesan"}
          </button>
        </form>

        <div className="w-full p-6 hidden md:flex items-center justify-center min-h-80">
          <div className="w-full h-full flex items-center justify-center text-white/50">
            <div className="text-center">
              <img src={contact} alt="" />
            </div>
          </div>
        </div>
      </div>

      <ModalAlert
        open={!!alert}
        onClose={() => setAlert(null)}
        type={alert?.type ?? "success"}
        title={alert?.title ?? ""}
        message={alert?.message ?? ""}
        icon={
          alert?.type === "success" ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-8 w-8 text-emerald-400"
            >
              <path
                d="M20 6L9 17l-5-5"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-8 w-8 text-red-400"
            >
              <path
                d="M12 9v4m0 4h.01M10.3 3.6h3.4L22 19.1A2 2 0 0 1 20.3 22H3.7A2 2 0 0 1 2 19.1L10.3 3.6Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )
        }
      />
    </>
  );
}
