import { IoIosArrowForward } from "react-icons/io";

const DiscussionSection = () => {
  return (
    <div className="flex flex-col justify-center items-center text-5xl font-semibold">
      <h1>Siap Diskusi Teknologi</h1>
      <h2 className="mt-2 text-transparent bg-linear-to-r from-[#C202D4] via-[#3F1CBF] to-[#487BE9] bg-clip-text ">Untuk Bisnis Anda?</h2>
      <div className="mt-10">
        <button className="flex gap-3 items-center mt-auto border text-xl border-primary-main text-primary-main px-4 py-3 rounded-full hover:bg-primary-main hover:text-black transition-all duration-300">
          Diskusi Kebutuhan <IoIosArrowForward />
        </button>
      </div>
    </div>
  );
};

export default DiscussionSection;
