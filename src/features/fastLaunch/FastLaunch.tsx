import Container from "../../components/common/Container";
import SectionWrapper from "../../components/common/SectionWrapper";
import Accordion from "./components/Accordion";

const FastLaunch = () => {
  return (
    <>
      <SectionWrapper className="bg-[#E3F8F8]">
        <Container>
          <h2 className="section-title">
            Fast launch. Fast results. <br />
            <span className="colored-word">Here's how.</span>
          </h2>

          <Accordion />
        </Container>
      </SectionWrapper>
    </>
  );
};

export default FastLaunch;
