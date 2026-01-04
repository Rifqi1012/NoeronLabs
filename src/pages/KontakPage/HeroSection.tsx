const HeroSection = () => {
  return (
    <div className="w-full flex flex-col gap-20">
      <div className="flex flex-col items-start max-w-xl mr-auto text-left">
        <h1 className="text-3xl md:text-5xl font-semibold">Hubungi Kami</h1>
        <h2 className="text-lg mt-2">
          Butuh bantuan, konsultasi, atau ingin bekerja sama? Tim kami siap
          membantu.
        </h2>
      </div>

      <div className="flex flex-col items-end text-right ml-auto max-w-xl">
        <h1 className="text-3xl md:text-5xl font-semibold text-white/50">Konsultasi Gratis</h1>
        <h2 className="text-white/50 mt-2 text-lg">
          Manfaatkan layanan konsultasi gratis bersama tim Noeron untuk membahas
          kebutuhan, ide, dan solusi terbaik bagi Anda.
        </h2>
      </div>
    </div>
  );
};

export default HeroSection;
