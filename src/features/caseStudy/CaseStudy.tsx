import MainButton from "../../components/common/buttons/MainButton";
import Container from "../../components/common/Container";
import SectionWrapper from "../../components/common/SectionWrapper";
import { useCountUp } from "../../hooks/useCountUp";
import Tabs from "./components/Tabs";

const CaseStudy = () => {
  const roi = useCountUp(1468);
  const conversion = useCountUp(859);
  const sales = useCountUp(73457);

  return (
    <>
      <SectionWrapper className="bg-[#EEECFF]">
        <Container>
          <div className="flex items-center justify-between gap-20">
            <div className="flex-[0.4] lg:flex-[0.5] hidden md:block">
              <img
                src="landing/caseStudy/caseStudy.webp"
                alt="case studey image"
                loading="lazy"
              />
            </div>

            <div className="flex-1 md:flex-[0.6] lg:flex-[0.5]">
              <h2 className="section-title text-left! xl:w-[95%] w-full">
                How <span className="colored-word"> Obvi</span> Drives Profits
                with Hands-Off Postcard Campaigns
              </h2>

              <p className="my-10 font-medium text-darkGray text-xl w-[85%] leading-8">
                The 🚀 supplements brand wanted to offset high ad costs and
                reach dormant customers. They scored 1000%+ ROIs.
              </p>

              <div className="flex flex-wrap items-start lg:items-center gap-5 lg:gap-0 justify-between">
                <div>
                  <h3
                    ref={roi.ref}
                    className="section-title text-4xl! text-left! mb-1"
                  >
                    {roi.count}%
                  </h3>
                  <p className="text-sm text-darkGray font-medium">ROI</p>
                </div>
                <div>
                  <h3
                    ref={conversion.ref}
                    className="section-title text-4xl! text-left! mb-1"
                  >
                    {(conversion.count / 100).toFixed(2)}%
                  </h3>
                  <p className="text-sm text-darkGray font-medium">
                    Conversion Rate
                  </p>
                </div>
                <div>
                  <h3
                    ref={sales.ref}
                    className="section-title text-4xl! text-left! mb-1"
                  >
                    ${sales.count.toLocaleString()}
                  </h3>
                  <p className="text-sm text-darkGray font-medium">
                    Sales Generated
                  </p>
                </div>
              </div>

              <MainButton
                text="Read case study"
                className="uppercase mt-10 bg-white text-sm hover:bg-lightBlack hover:text-white px-6"
              />
              <Tabs />
            </div>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
};

export default CaseStudy;
