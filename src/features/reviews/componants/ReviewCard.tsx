import { FaTwitter } from "react-icons/fa";
interface PostProps {
  img: string;
  alt: string;
  name: string;
  account: string;
  comment: string;
}

const ReviewCard: React.FC<PostProps> = ({
  img,
  alt,
  name,
  account,
  comment,
}) => {
  return (
    <>
      <div className="border-2 border-lightBlack rounded-xl p-5 mr-5 max-w-[450px] min-h-[260px]">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={img} alt={alt} loading="lazy" />
            <p className="font-medium text-sm text-lightBlack">
              {name}
              <a href="#" className="block text-darkGray">
                {account}
              </a>
            </p>
          </div>
          <FaTwitter className="text-black text-2xl" />
        </div>

        <p className="mt-5 font-medium text-darkGray w-[90%]">{comment}</p>
      </div>
    </>
  );
};

export default ReviewCard;
