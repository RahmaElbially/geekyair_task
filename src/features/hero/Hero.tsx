import TryItButton from "../../components/common/buttons/TryItButton";
import Container from "../../components/common/Container";
import { FaStar } from "react-icons/fa";
import SectionWrapper from "../../components/common/SectionWrapper";

interface HeroProps {
  isOpen: boolean;
}
const stars = Array(5).fill(0);

export default function Hero({ isOpen }: HeroProps) {
  return (
    <>
      <SectionWrapper className={`bg-[#E0F8F2] ${isOpen ? "mt-80" : "mt-10"}`}>
        <Container className="flex items-center">
          <div className="flex-1 md:flex-[0.6]">
            <h1 className="font-bold xl:text-7xl lg:text-6xl text-5xl xl:w-[96%] w-full">
              Meet your <br />
              <span className="colored-word">favorite</span>
              new (old) marketing channel.
            </h1>

            <p className="text-xl font-medium text-darkGray w-full lg:w-[80%] xl:w-[75%] my-10">
              Remarkable results. Easier than email. Postcard marketing
              reinvented for modern ecommerce.
            </p>

            <div className="flex flex-col [@media(min-width:400px)]:flex-row items-center gap-10">
              <TryItButton className="order-2 [@media(min-width:400px)]:order-1" />
              <div className="order-1 [@media(min-width:400px)]:order-2">
                <ul className="flex gap-3 [@media(min-width:400px)]:gap-1">
                  {stars.map((_, index) => (
                    <li key={index}>
                      <FaStar className="text-[#FDC639]" />
                    </li>
                  ))}
                </ul>
                <p className="mt-2 [@media(min-width:400px)]:mt-0">
                  5.0 Shopify Rating
                </p>
              </div>
            </div>
          </div>

          <div className="flex-[0.4] hidden md:block">
            <img
              src="landing/hero/hero.webp"
              alt="Hero Image"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
