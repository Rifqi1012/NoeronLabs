import Faq from "../../assets/vector/faq.svg";
import { CiCircleQuestion } from "react-icons/ci";

const HeroSection = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 items-center gap-8">
      <div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold">
          Berikan Aku Pertanyaan?
        </h1>
        <h2 className="mt-3 text-white/80">
          Cari Topik Yang Kamu Bingungkan, Kami Akan Membantu Menjawab
          Kebingungan Mu.
        </h2>
        <button
          className="
                    mt-5
                    border border-primary-main
                    text-primary-main
                    px-6 py-3
                    text-sm
                    sm:text-lg
                    rounded-full
                    hover:bg-primary-main
                    hover:text-black
                    transition-all duration-300
                    flex gap-3 items-center
                  "
        >
          Ajukan Pertanyaan <CiCircleQuestion className="text-2xl sm:text-3xl"/>
        </button>
      </div>
      <div className="hidden md:block">
        <img src={Faq} alt="FAQ Illustration" className="w-full h-auto" />
      </div>
    </div>
  );
};

export default HeroSection;
