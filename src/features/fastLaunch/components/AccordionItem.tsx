import type { FC } from "react";

interface AccordionItemProps {
  number: string;
  title: string;
  description: string;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem: FC<AccordionItemProps> = ({
  number,
  title,
  description,
  isOpen,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer flex gap-6 py-6 transition-all"
    >
      <div className="relative">
        <div
          className={`text-5xl font-covered ${
            isOpen ? "text-titleColor" : "text-[#00938766]"
          }`}
        >
          {number}
        </div>

        {isOpen && (
          <span className="absolute right-[50%] -bottom-10 h-full w-0.5 bg-lightBlack rounded-full"></span>
        )}
      </div>

      <div>
        <h3
          className={`font-bold text-4xl transition-all ${
            isOpen ? "text-lightBlack" : "text-[#2E2F3566]"
          }`}
        >
          {title}
        </h3>

        <div
          className={`overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"
          }`}
        >
          <p className="text-lg text-darkGray leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;
