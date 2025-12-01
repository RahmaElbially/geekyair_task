import MainButton from "../../../common/buttons/MainButton";

const CopyRights = () => {
  return (
    <>
      <div className="py-14 border-t border-[#E6E6E7]">
        <div className="flex justify-between items-center flex-wrap gap-5">
          <div>
            <img src="logo.svg" alt="logo" />
            <p className="font-medium text-darkGray text-sm mt-2">
              © 2022 PostPilot, Inc. All rights reserved.
            </p>
          </div>

          <div>
            <MainButton
              text="Login"
              className="hover:bg-lightBlack hover:text-white"
            />
            <MainButton
              text="Try it for free"
              className="bg-orangeColor text-white ml-5 hover:bg-white hover:text-orangeColor"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CopyRights;
