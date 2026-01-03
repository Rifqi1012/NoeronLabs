import GradientText from "@/components/GradientText"

const KontakPage = () => {
  return (
    <div>
          <GradientText
            colors={["#4015FF", "#BB2FB9"]}
            animationSpeed={5}
            showBorder={false}
            className="
                      text-[50px] sm:text-[50px] md:text-[50px] lg:text-[100px]
                      font-extrabold
                      blur-[0.3px]
                      select-none
                      leading-none
                    "
          >
            COMING SOON
          </GradientText>
        </div>
  )
}

export default KontakPage