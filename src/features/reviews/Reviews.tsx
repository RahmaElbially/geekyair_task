import TryItButton from "../../components/common/buttons/TryItButton";
import Container from "../../components/common/Container";
import SectionWrapper from "../../components/common/SectionWrapper";
import { reviewsData } from "../../data/ReviewsData";
import ReviewCard from "./componants/ReviewCard";

const Reviews = () => {
  const duplicatedReviews = [...reviewsData, ...reviewsData];

  return (
    <>
      <SectionWrapper>
        <Container>
          <h2 className="section-title">
            PostPilot is🔥for
            <span className="colored-word uppercase"> Dtc</span>
          </h2>

          <div className="overflow-hidden mt-20">
            <div className="flex w-max animate-scroll">
              {duplicatedReviews.map((post, index) => (
                <ReviewCard key={index} {...post} />
              ))}
            </div>
          </div>

          <TryItButton className="mt-20 mx-auto block" />
        </Container>
      </SectionWrapper>
    </>
  );
};

export default Reviews;
