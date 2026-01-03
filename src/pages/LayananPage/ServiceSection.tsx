import website from "../../assets/vector/website.svg";
import maintenance from "../../assets/vector/maintenance.svg";

const ServiceSection = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
      <div
        className="
          flex flex-col items-center
          p-6 gap-5 rounded-[22px]
          bg-white/5 backdrop-blur-xl
          border border-white/10
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        "
      >
        <div className="h-50 flex items-center justify-center">
          <img
            src={website}
            alt="Website Development"
            className="h-full w-auto object-contain"
          />
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl text-center font-medium">
          Website Development
        </h1>

        <h2 className="text-lg sm:text-xl lg:text-3xl text-center text-white/80">
          Solusi Website Modern & Berkelanjutan
        </h2>

        <button
          className="
            mt-4
            border border-[#E70AFF]
            text-[#E70AFF]
            px-6 py-3
            rounded-full
            hover:bg-[#E70AFF]
            hover:text-black
            transition-all duration-300
          "
        >
          Konsultasi Sekarang
        </button>
      </div>

      <div
        className="
          flex flex-col items-center
          p-6 gap-5 rounded-[22px]
          bg-white/5 backdrop-blur-xl
          border border-white/10
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        "
      >
        <div className="h-50 flex items-center justify-center">
          <img
            src={maintenance}
            alt="System Maintenance"
            className="h-full w-auto object-contain"
          />
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl text-center font-medium">
          System Maintenance
        </h1>

        <h2 className="text-lg sm:text-xl lg:text-3xl text-center text-white/80">
          Pemantauan & Optimalisasi Sistem Berkelanjutan
        </h2>

        <button
          className="
            mt-4
            border border-[#E70AFF]
            text-[#E70AFF]
            px-6 py-3
            rounded-full
            hover:bg-[#E70AFF]
            hover:text-black
            transition-all duration-300
          "
        >
          Konsultasi Sekarang
        </button>
      </div>
    </div>
  );
};

export default ServiceSection;
