import website from "../../assets/vector/website.svg";
import maintenance from "../../assets/vector/maintenance.svg";
import { IoIosArrowForward } from "react-icons/io";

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

        <a
          href="https://wa.me/6282312730633?text=Halo%20Noeron%20Labs,%20saya%20ingin%20konsultasi%20tentang%20layanan%20Website%20Development."
          target="__blank"
          className="
            mt-4
            border border-primary-main
            text-primary-main
            px-6 py-3
            rounded-full
            hover:bg-primary-main
            hover:text-black
            transition-all duration-300
            flex gap-3 items-center
          "
        >
          Konsultasi Sekarang <IoIosArrowForward />
        </a>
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

        <a
          href="https://wa.me/6282312730633?text=Halo%20Noeron%20Labs,%20saya%20ingin%20konsultasi%20tentang%20layanan%20System%20Maintenance."
          target="__blank"
          className="
            mt-4
            border border-primary-main
            text-primary-main
            px-6 py-3
            rounded-full
            hover:bg-primary-main
            hover:text-black
            transition-all duration-300
            flex gap-3 items-center
          "
        >
          Konsultasi Sekarang <IoIosArrowForward />
        </a>
      </div>
    </div>
  );
};

export default ServiceSection;
