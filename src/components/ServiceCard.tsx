
type ServiceCardProps = {
  title: string;
  to?: string;
  svgSrc?: string;
  SvgComponent?: React.ReactNode;
  className?: string;
};

export default function ServiceCard({
  title,
  svgSrc,
  SvgComponent,
}: ServiceCardProps) {

  return (
      <div
        className="
          relative
          rounded-[22px]
          bg-white/5 backdrop-blur-xl
          border border-white/10
          shadow-[0_10px_40px_rgba(0,0,0,0.45)]
          overflow-hidden
          transition-all duration-300
          group-hover:border-white/20
          group-hover:shadow-[0_20px_80px_rgba(120,90,255,0.35)]
        "
      >
        <div className="flex items-center justify-center px-6 pt-10 pb-8 h-55">
          <div
            className="
              transition-transform duration-300
              group-hover:scale-110
              group-hover:opacity-90
            "
          >
            {SvgComponent ? (
              SvgComponent
            ) : svgSrc ? (
              <img
                src={svgSrc}
                alt={title}
                className="w-full max-w-64 h-auto transition-all duration-300 group-hover:brightness-110"
                loading="lazy"
              />
            ) : (
              <div className="w-full max-w-64 aspect-4/3 rounded-xl bg-black/5" />
            )}
          </div>
        </div>

        {/* TITLE */}
        <div className="px-6 pb-10">
          <h3
            className="
              text-center text-3xl sm:text-4xl font-extrabold tracking-wide
              text-white
              transition-colors duration-300
              group-hover:text-primary-light
            "
          >
            {title}
          </h3>
        </div>

        {/* subtle hover overlay */}
        <div
          className="
            pointer-events-none
            absolute inset-0
            opacity-0
            group-hover:opacity-100
            transition-opacity duration-300
            bg-linear-to-br from-white/10 to-transparent
          "
        />
      </div>
  );
}
