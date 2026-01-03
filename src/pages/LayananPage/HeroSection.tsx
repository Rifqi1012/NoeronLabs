const HeroSection = () => {
  return (
    <div className="mt-20 sm:mt-28 lg:mt-32 mb-20 sm:mb-28 lg:mb-32 w-full">
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-10">
        LAYANAN KAMI
      </h1>

      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2">
        Solusi Digital
      </h2>

      <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
        Berbasis{" "}
        <span className="text-transparent bg-linear-to-r from-[#C202D4] via-[#3F1CBF] to-[#487BE9] bg-clip-text">
          Teknologi
        </span>
      </h3>
    </div>
  );
};

export default HeroSection;
