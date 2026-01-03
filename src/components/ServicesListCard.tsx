import { FaCheckCircle } from "react-icons/fa";

type ServiceCardProps = {
  title: string;
  image: string;
  features: string[];
  buttonLabel?: string;
  onButtonClick?: () => void;
};

export default function ServiceListCard({
  title,
  image,
  features,
  buttonLabel = "Tanya PriceList",
  onButtonClick,
}: ServiceCardProps) {
  return (
    <div
      className="
        border rounded-[22px]
        bg-white/5 backdrop-blur-xl border-white/10
        shadow-[0_10px_40px_rgba(0,0,0,0.45)]
        p-5 max-w-5xl mx-auto
      "
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* IMAGE */}
        <div className="flex justify-center">
          <img src={image} alt={title} className="w-72 md:w-80" />
        </div>

        {/* CONTENT */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-semibold mb-5">{title}</h1>

          <div className="space-y-3">
            {features.map((item, index) => (
              <div key={index} className="flex gap-3 items-center">
                <FaCheckCircle className="text-primary-light" />
                <p>{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex md:justify-start justify-center">
            <button
              onClick={onButtonClick}
              className="
                border border-[#BB2FB9]
                px-6 py-3
                rounded-full
                hover:bg-[#BB2FB9]
                hover:text-white
                transition-all duration-300
              "
            >
              {buttonLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
