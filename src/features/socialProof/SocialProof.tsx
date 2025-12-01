import Container from "../../components/common/Container";
import SectionWrapper from "../../components/common/SectionWrapper";
const images = [
  "landing/social/social1.webp",
  "landing/social/social2.webp",
  "landing/social/social3.webp",
  "landing/social/social4.webp",
];

export default function SocialProof() {
  return (
    <SectionWrapper>
      <Container>
        <h2 className="section-title">
          Trusted by thousands <br /> of top DTC{" "}
          <span className="colored-word">brands.</span>
        </h2>

        <div className="mt-20 grid grid-cols-2 gap-10 overflow-hidden h-[350px]">
          <div className="relative overflow-hidden">
            <div className="animate-scroll-up flex flex-col">
              {[...images, ...images].map((img, i) => (
                <div key={i} className="py-4">
                  <img
                    src={img}
                    alt="social images"
                    loading="lazy"
                    className="w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden">
            <div className="animate-scroll-down flex flex-col">
              {[...images, ...images].map((img, i) => (
                <div key={i} className="py-4">
                  <img
                    src={img}
                    alt="social images"
                    loading="lazy"
                    className="w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
