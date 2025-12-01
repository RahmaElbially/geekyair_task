import Container from "../../components/common/Container";
import SectionWrapper from "../../components/common/SectionWrapper";
import MetricItem from "./components/MetricItem";

const metricsData = [
  {
    number: 28,
    suffix: "X",
    text: "Higher response rate than email & digital",
  },
  { img: "landing/metrics/metrics.webp", text: "Your messages get read" },
  {
    number: 17,
    suffix: " Days",
    text: "Lifespan of a postcard vs. seconds for email or SMS",
  },
];

export default function Metrics() {
  return (
    <SectionWrapper className="bg-[#F3FAFA]">
      <Container className="xl:w-[82%] w-[90%]">
        <h2 className="section-title">
          Why use direct mail? <br />
          It <span className="colored-word">works</span> like crazy.
        </h2>

        <div className="metrics flex flex-wrap justify-center lg:justify-between items-center xl:gap-17 lg:gap-0 md:gap-10 gap-10 mt-20">
          {metricsData.map((item, i) => {
            return (
              <MetricItem
                key={i}
                {...item}
                className={`
                  ${i === 0 && "order-1 lg:order-1"}  
                  ${i === 1 && "order-2 md:order-3 lg:order-2"}
                  ${i === 2 && "order-3 md:order-2 lg:order-3"}
                  `}
              />
            );
          })}
        </div>
      </Container>
    </SectionWrapper>
  );
}
