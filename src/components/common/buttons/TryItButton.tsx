import MainButton from "./MainButton";

interface TryItButtonProps {
  className?: string;
}

export default function TryItButton({ className }: TryItButtonProps) {
  return (
    <MainButton
      text="Try It Risk-Free"
      className={`uppercase bg-orangeColor text-white hover:bg-white hover:text-orangeColor px-8 md:px-14 ${className}`}
    />
  );
}
