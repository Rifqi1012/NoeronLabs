import maintenance from "../../assets/vector/menten.svg";
import customweb from "../../assets/vector/customweb.svg";
import landing from "../../assets/vector/Landing.svg";
import { FaCheckCircle } from "react-icons/fa";

const WebsitePage = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        className="
          flex flex-col items-center
          p-5 gap-5 rounded-[22px]
          bg-white/5 backdrop-blur-xl
          border border-white/10
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        "
      >
        <div className="h-45 w-full flex items-center justify-center">
          <img
            src={landing}
            alt="Landing Page"
            className="h-full w-auto object-contain"
          />
        </div>

        <h1 className="text-2xl text-center">Landing Page Solution</h1>

        <div className="space-y-3 min-h-35 w-full">
          <p className="flex gap-3 items-center text-lg">
            <FaCheckCircle className="text-[#E70AFF]" />
            <span>Server & Domain Siap Pakai</span>
          </p>
          <p className="flex gap-3 items-center text-lg">
            <FaCheckCircle className="text-[#E70AFF]" />
            <span>Desain Web 1 Halaman</span>
          </p>
          <p className="flex gap-3 items-center text-lg">
            <FaCheckCircle className="text-[#E70AFF]" />
            <span>Pengoprasian Minor & Perubahan Terbatas</span>
          </p>
        </div>

        <button className="mt-auto border border-[#E70AFF] text-[#E70AFF] px-4 py-3 rounded-full hover:bg-[#E70AFF] hover:text-black transition-all duration-300">
          Konsultasi Sekarang
        </button>
      </div>

      <div
        className="
          flex flex-col items-center
          p-5 gap-5 rounded-[22px]
          bg-white/5 backdrop-blur-xl
          border border-white/10
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        "
      >
        <div className="h-45 w-full flex items-center justify-center">
          <img
            src={customweb}
            alt="Custom Web System"
            className="h-full w-auto object-contain"
          />
        </div>

        <h1 className="text-2xl text-center">Custom Web System</h1>

        <div className="space-y-3 min-h-35 w-full">
          <p className="flex gap-3 items-center text-lg">
            <FaCheckCircle className="text-[#E70AFF]" />
            <span>Desain & Fiture custom sesuai request</span>
          </p>
          <p className="flex gap-3 items-center text-lg">
            <FaCheckCircle className="text-[#E70AFF]" />
            <span>Integrasi API & pihak ketiga</span>
          </p>
          <p className="flex gap-3 items-center text-lg">
            <FaCheckCircle className="text-[#E70AFF]" />
            <span>Keamanan & skabilitas tinggi</span>
          </p>
        </div>

        <button className="mt-auto border border-[#E70AFF] text-[#E70AFF] px-4 py-3 rounded-full hover:bg-[#E70AFF] hover:text-black transition-all duration-300">
          Konsultasi Sekarang
        </button>
      </div>

      <div
        className="
          flex flex-col items-center
          p-5 gap-5 rounded-[22px]
          bg-white/5 backdrop-blur-xl
          border border-white/10
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        "
      >
        <div className="h-45 w-full flex items-center justify-center">
          <img
            src={maintenance}
            alt="Maintenance System"
            className="h-full w-auto object-contain"
          />
        </div>

        <h1 className="text-2xl text-center">Maintenance System</h1>

        <div className="space-y-3 min-h-35 w-full">
          <p className="flex gap-3 items-center text-lg">
            <FaCheckCircle className="text-[#E70AFF]" />
            <span>Pemantauan server & uptime 24/7</span>
          </p>
          <p className="flex gap-3 items-center text-lg">
            <FaCheckCircle className="text-[#E70AFF]" />
            <span>Perbaikan bug & optimasi performa</span>
          </p>
          <p className="flex gap-3 items-center text-lg">
            <FaCheckCircle className="text-[#E70AFF]" />
            <span>Backup & keamanan sistem lanjut</span>
          </p>
          <p className="flex gap-3 items-center text-lg">
            <FaCheckCircle className="text-[#E70AFF]" />
            <span>Support teknis dedicated</span>
          </p>
        </div>

        <button className="mt-auto border border-[#E70AFF] text-[#E70AFF] px-4 py-3 rounded-full hover:bg-[#E70AFF] hover:text-black transition-all duration-300">
          Konsultasi Sekarang
        </button>
      </div>
    </div>
  );
};

export default WebsitePage;
