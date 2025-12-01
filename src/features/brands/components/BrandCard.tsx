interface BrandProps {
  img: string;
  alt: string;
  title: string;
  paragraph: string;
  bgColor: string;
}

const BrandCard: React.FC<BrandProps> = ({
  img,
  alt,
  title,
  paragraph,
  bgColor,
}) => {
  return (
    <>
      <div
        className="w-[90%] mx-auto sm:w-full text-center py-15 xl:px-8 px-4 rounded-xl cursor-pointer transition-transform duration-300 hover:-translate-y-5 hover:shadow-lg"
        style={{ backgroundColor: bgColor }}
      >
        <img src={img} alt={alt} loading="lazy" className="mx-auto w-[70%]" />
        <div className="data mx-auto mt-10">
          <h3 className="font-bold text-2xl mx-auto mb-4">{title}</h3>
          <p className="font-medium text-darkGray xl:w-[85%] w-[90%] mx-auto ">
            {paragraph}
          </p>
        </div>
      </div>
    </>
  );
};

export default BrandCard;
