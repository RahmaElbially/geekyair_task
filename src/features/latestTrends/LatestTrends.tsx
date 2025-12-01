import Container from "../../components/common/Container";
import SectionWrapper from "../../components/common/SectionWrapper";

const trendsData = [
  {
    img: "landing/trends/trend1.webp",
    alt: "trend image 1",
    text: "3 Low-Cost Campaigns You Must Run to Win BFCM",
  },
  {
    img: "landing/trends/trend2.webp",
    alt: "trend image 2",
    text: "Postcard Marketing: The Definitive Guide to High ROI [2022]",
  },
  {
    img: "landing/trends/trend3.webp",
    alt: "trend image 3",
    text: "The Ultimate Guide to Thank You Notes for Ecommerce",
  },
];

const LatestTrends = () => {
  return (
    <>
      <SectionWrapper className="bg-[#F3FAFA]">
        <Container>
          <h2 className="section-title">
            Latest trends &<span className="colored-word"> insights</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-20">
            {trendsData.map((trend, i) => (
              <div key={i} className="flex flex-col w-[90%] mx-auto sm:w-full ">
                <img
                  src={trend.img}
                  alt={trend.alt}
                  loading="lazy"
                  className="w-full h-auto"
                />
                <h3 className="font-bold text-xl mt-4 lg:w-[80%] w-full">
                  {trend.text}
                </h3>
              </div>
            ))}
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
};

export default LatestTrends;
