import { useState } from "react";
import AccordionItem from "./AccordionItem";
import { steps } from "../../../data/AccordionData";
export default function Accordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(2);
  const toggle = (index: number) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <div className="xl:w-[35%] lg:w-[45%] w-full">
      {steps.map((step, i) => (
        <AccordionItem
          key={i}
          number={step.number}
          title={step.title}
          description={step.description}
          isOpen={openIndex === i}
          onClick={() => toggle(i)}
        />
      ))}
    </div>
  );
}
