import { FaWhatsapp, FaInstagram } from "react-icons/fa";

const ContactSection = () => {
  return (
    <div className="w-full flex justify-center px-4">
      <div className="w-full max-w-4xl space-y-6">
        {/* Whatsapp Card */}
        <a
          href="https://wa.me/6282312730633"
          target="_blank"
          rel="noreferrer"
          className="
            group block
            rounded-[32px]
            border border-primary-main/50
            bg-white/5 backdrop-blur-xl
            shadow-[0_10px_40px_rgba(0,0,0,0.45)]
            px-6 sm:px-10 py-6
            transition-all duration-300
            hover:-translate-y-2 hover:shadow-[0_25px_80px_rgba(231,10,255,0.25)]
            hover:border-primary-main
            active:translate-y-0
          "
        >
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-start sm:items-center">
            <div
              className="
                text-6xl sm:text-7xl text-primary-main
                transition-transform duration-300
                group-hover:scale-110
              "
            >
              <FaWhatsapp />
            </div>

            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-semibold">
                Chat WhatsApp
              </h1>
              <p className="mt-2 text-white/80 leading-relaxed">
                Hubungi tim Noeron melalui WhatsApp dan dapatkan layanan
                konsultasi gratis untuk mendiskusikan kebutuhan serta solusi
                terbaik.
              </p>
            </div>

            <div
              className="
                hidden sm:flex
                text-white/50
                transition-all duration-300
                group-hover:text-white group-hover:translate-x-1
              "
            >
              →
            </div>
          </div>
        </a>

        {/* Instagram Card */}
        <a
          href="https://instagram.com/noeronlabs" // ganti link IG kamu
          target="_blank"
          rel="noreferrer"
          className="
            group block
            rounded-[32px]
            border border-primary-main/50
            bg-white/5 backdrop-blur-xl
            shadow-[0_10px_40px_rgba(0,0,0,0.45)]
            px-6 sm:px-10 py-6
            transition-all duration-300
            hover:-translate-y-2 hover:shadow-[0_25px_80px_rgba(63,28,191,0.25)]
            hover:border-primary-main
            active:translate-y-0
          "
        >
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-start sm:items-center">
            <div
              className="
                text-6xl sm:text-7xl text-primary-main
                transition-transform duration-300
                group-hover:scale-110
              "
            >
              <FaInstagram />
            </div>

            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-semibold">
                DM Instagram
              </h1>
              <p className="mt-2 text-white/80 leading-relaxed">
                Hubungi tim Noeron melalui Instagram dan dapatkan layanan
                konsultasi gratis untuk mendiskusikan kebutuhan serta solusi
                terbaik.
              </p>
            </div>

            <div
              className="
                hidden sm:flex
                text-white/50
                transition-all duration-300
                group-hover:text-white group-hover:translate-x-1
              "
            >
              →
            </div>
          </div>
        </a>
      </div>
    </div>
  );
};

export default ContactSection;
