import { FaStar } from "react-icons/fa";
import Container from "../../components/common/Container";
import MainButton from "../../components/common/buttons/MainButton";
import SectionWrapper from "../../components/common/SectionWrapper";

const CTA = () => {
  const stars = Array(5).fill(0);
  return (
    <>
      <SectionWrapper className="bg-[#FF6D2C] lg:py-0">
        <Container className="flex items-center text-white">
          <div className="flex-1 lg:flex-[0.5] md:flex-[0.6]">
            <h2 className="font-bold xl:text-7xl lg:text-6xl text-5xl xl:w-[76%] lg:w-[80%] w-full mb-5">
              Try PostPilot Risk-Free
            </h2>
            <p className="font-medium text-xl mb-8">
              No contracts. No commitments. Guaranteed results.*
            </p>

            <div className="flex flex-col [@media(min-width:400px)]:flex-row items-center gap-10">
              <MainButton
                text="Get started"
                className="uppercase text-sm px-8 bg-white text-lightBlack hover:bg-lightBlack hover:text-white order-2 [@media(min-width:400px)]:order-1"
              />
              <div className="order-1 [@media(min-width:400px)]:order-2">
                <ul className="flex gap-3 [@media(min-width:400px)]:gap-3">
                  {stars.map((_, index) => (
                    <li key={index}>
                      <FaStar />
                    </li>
                  ))}
                </ul>
                <p className="mt-2 [@media(min-width:400px)]:mt-0">
                  5.0 Shopify Rating
                </p>
              </div>
            </div>

            <p className="text-sm mt-10">
              * for qualified brands with over $1m annual Shopify revenue.
            </p>
          </div>

          <div className="flex-[0.4] lg:flex-[0.5] hidden md:block">
            <img
              src="landing/cta/cta.webp"
              alt="cta Image"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
};

export default CTA;
