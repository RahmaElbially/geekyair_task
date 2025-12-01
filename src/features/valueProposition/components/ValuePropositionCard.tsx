import React from "react";
import { RiDoubleQuotesL } from "react-icons/ri";

interface ValuePropositionCardProps {
  title: string;
  colorTitle: string;
  paragraph: string;
  quote: string;
  name: string;
  logo: string;
  className?: string;
}

const ValuePropositionCard: React.FC<ValuePropositionCardProps> = ({
  title,
  colorTitle,
  paragraph,
  quote,
  name,
  logo,
  className,
}) => {
  return (
    <div className={`${className}`}>
      <h3 className="font-bold xl:text-6xl lg:text-5xl text-4xl w-[95%]">
        {title.split(colorTitle).map((part, i, arr) => (
          <React.Fragment key={i}>
            {part}
            {i < arr.length - 1 && (
              <span className="colored-word xl:text-7xl lg:text-6xl text-5xl">
                {colorTitle}
              </span>
            )}
          </React.Fragment>
        ))}
      </h3>

      <p className="font-medium text-lg text-darkGray my-10 w-[80%]">
        {paragraph}
      </p>

      <div className="relative border-2 border-[#D1C7BE] rounded-2xl p-8 w-full">
        <div className="absolute -top-5 left-6 text-orangeColor text-4xl">
          <RiDoubleQuotesL className="bg-[#FDF3EA]" />
        </div>

        <p className="font-medium text-darkGray italic w-[80%]">{quote}</p>

        <div className="flex justify-between mt-7">
          <p className="text-[#A89B90]">{name}</p>
          <img src={logo} alt="value proposition image" loading="lazy" />
        </div>
      </div>
    </div>
  );
};

export default ValuePropositionCard;
