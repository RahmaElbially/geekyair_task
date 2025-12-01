import Container from "../../components/common/Container";
import TryItButton from "../../components/common/buttons/TryItButton";
import ValuePropositionCard from "./components/ValuePropositionCard";
import { valuePropositionsData } from "../../data/ValuePropositionsData";
import SectionWrapper from "../../components/common/SectionWrapper";

export default function ValueProposition() {
  return (
    <SectionWrapper className="bg-[#FDF3EA]">
      <Container>
        <h2 className="md:w-[60%] sm:w-[75%] w-full section-title">
          PostPilot makes it a<span className="colored-word"> cinch </span>
          to send personalized, profit-generating postcards.
        </h2>

        {valuePropositionsData.map((item, i) => {
          return <ValuePropositionCard key={i} {...item} />;
        })}

        <TryItButton />
      </Container>
    </SectionWrapper>
  );
}
