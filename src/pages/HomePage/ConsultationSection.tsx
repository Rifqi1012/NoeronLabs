import Bg from "../../assets/Consultation.png";
const ConsultationSection = () => {
  return (
    <div
      className="max-w-5xl mx-auto relative rounded-t-[55px] rounded-br-[55px] overflow-hidden
  bg-linear-to-b from-[#034750] via-[#8244F3] to-[#6B1533]"
    >
      <img
        src={Bg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div
        className="relative z-10 flex flex-col items-center justify-center
    text-center px-6 min-h-105"
      >
        <h1 className="text-3xl md:text-4xl font-semibold text-white mb-4">
          Mari Bangun Teknologi yang Benar-Benar Bekerja untuk Bisnis Anda
        </h1>

        <h2 className="text-white/90 max-w-3xl">
          Bermitra dengan NOERON untuk merancang, mengembangkan, dan
          mengoptimalkan solusi teknologi yang mendorong dampak nyata bagi
          bisnis.
        </h2>
        <div className="mt-5">
          <button className="bg-black hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#8244F3] transition-transform duration-300 px-4 py-3 rounded-full">
            MULAI KONSULTASI
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsultationSection;
