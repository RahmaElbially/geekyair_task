interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

const SectionWrapper = ({ children, className = "" }: SectionProps) => {
  return <section className={`py-20 ${className}`}>{children}</section>;
};

export default SectionWrapper;
