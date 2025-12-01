import Container from "../../common/Container";
import { GiHamburgerMenu } from "react-icons/gi";
import MainButton from "../../common/buttons/MainButton";
import NavbarLinks from "./components/NavbarLinks";

interface NavbarProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Navbar({ isOpen, setIsOpen }: NavbarProps) {
  return (
    <nav className="bg-white py-4 fixed top-0 w-full z-10 shadow-lg">
      <Container className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5">
        <div className="w-full flex justify-between items-center">
          <div className="logo">
            <img src="logo.svg" alt="Logo" loading="lazy" />
          </div>

          <button
            className="cursor-pointer block lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <GiHamburgerMenu className="text-xl hover:text-orangeColor" />
          </button>

          {/* Desktop links */}
          <div className="lg:flex justify-between items-center gap-7 hidden">
            <NavbarLinks />

            <div className="buttons">
              <MainButton
                text="Login"
                className="hover:bg-lightBlack hover:text-white"
              />
              <MainButton
                text="Create free account"
                className="bg-orangeColor text-white ml-5 hover:bg-white hover:text-orangeColor"
              />
            </div>
          </div>
        </div>

        {/* Mobile links */}
        {isOpen && (
          <div className="w-full flex flex-col gap-5 lg:hidden mt-3">
            <NavbarLinks />

            <div className="buttons flex flex-col sm:flex-row gap-3 w-full">
              <MainButton
                text="Login"
                className="hover:bg-lightBlack hover:text-white w-full sm:w-1/2"
              />
              <MainButton
                text="Create free account"
                className="bg-orangeColor text-white hover:bg-white hover:text-orangeColor w-full sm:w-1/2"
              />
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}
