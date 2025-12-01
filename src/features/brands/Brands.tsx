import Container from "../../components/common/Container";
import SectionWrapper from "../../components/common/SectionWrapper";
import { brandsData } from "../../data/BrandsData";
import BrandCard from "./components/BrandCard";

export default function Brands() {
  return (
    <SectionWrapper>
      <Container>
        <h2 className="section-title">
          Everything your brand needs to <br />
          <span className="colored-word">make your brand unforgettable</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-20 gap-10">
          {brandsData.map((brand, index) => (
            <BrandCard key={index} {...brand} />
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
