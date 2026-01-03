import GradientText from "@/components/GradientText";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[calc(100vh-96px)] overflow-hidden flex items-center justify-center">
      <div className="pointer-events-none absolute inset-0 flex items-start justify-center pt-10 md:pt-12">
        <GradientText
          colors={["#4015FF", "#BB2FB9"]}
          animationSpeed={5}
          showBorder={false}
          className="
            text-[80px] sm:text-[160px] md:text-[220px] lg:text-[260px]
            font-extrabold
            opacity-35
            blur-[0.3px]
            select-none
            leading-none
          "
        >
          NOERON
        </GradientText>
      </div>
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
          Mengubah Ide Menjadi Teknologi <br className="hidden sm:block" />
          yang Siap Berkembang
        </h1>

        <p className="mt-8 text-base sm:text-lg text-white/70">
          Membantu bisnis membangun solusi digital yang andal dan mudah
          dikembangkan.
        </p>
        <div className="flex gap-2 items-center justify-center mt-8">
          <span className="h-3 w-3 shadow-2xl shadow-[#E70AFF] rounded-full bg-linear-to-b from-[#A100FF] to-[#E70AFF]" />
          <span className="h-2 w-12 shadow-2xl shadow-[#E70AFF] rounded-full bg-linear-to-b from-[#A100FF] to-[#E70AFF]" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
