import { useCountUp } from "../../../hooks/useCountUp";

interface MetricItemProp {
  number?: number;
  suffix?: string;
  text: string;
  img?: string;
  className?: string;
}

const MetricItem = ({
  number,
  suffix,
  text,
  img,
  className,
}: MetricItemProp) => {
  const countUp = number !== undefined ? useCountUp(number) : null;
  return (
    <div
      className={`text-center flex flex-col items-center gap-3 w-full sm:w-auto ${className}`}
    >
      {number !== undefined && (
        <h3
          ref={countUp?.ref || null}
          className="font-bold xl:text-6xl text-5xl"
        >
          {countUp?.count}
          {suffix}
        </h3>
      )}
      {img && <img src={img} alt="metrics image" loading="lazy" />}
      <p className="text-darkGray font-medium w-[80%]">{text}</p>
    </div>
  );
};

export default MetricItem;
