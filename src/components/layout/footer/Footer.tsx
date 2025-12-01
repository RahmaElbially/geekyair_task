import { Link } from "react-router-dom";
import Container from "../../common/Container";
import CopyRights from "./components/CopyRights";

const companyLinks1 = [
  "About us",
  "Partner program",
  "Career",
  "Contact us",
  "Privacy Policy",
];

const companyLinks2 = [
  "Pricing",
  "Reviews",
  "Direct Mail Academy",
  "Success stories",
  "Terms & conditions",
];

const Footer = () => {
  return (
    <>
      <footer>
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:gap-10 gap-3 py-20">
            <div>
              <img src="footerLogo.svg" alt="Footer logo" />
              <p className="text-sm font-medium text-darkGray leading-6 mt-6 md:w-[70%] w-[80%]">
                Our paper is sourced from FSC-certified mills. We plant enough
                trees to more than double our paper usage.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-sm mb-7">Company</h3>
              <div className="grid grid-cols-2">
                {[companyLinks1, companyLinks2].map((group, groupIndex) => (
                  <ul key={groupIndex} className="space-y-2">
                    {group.map((text, index) => (
                      <li key={index}>
                        <Link
                          to={""}
                          className="hover:underline hover:opacity-70 transition duration-200"
                        >
                          {text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-sm mt-7 lg:mt-0">Contact</h3>
              <p className="font-medium my-7">
                <img src="email.svg" alt="email icon" className="inline mr-2" />
                support@postpilot.com
              </p>
              <p className="font-medium md:w-[80%] w-[90%]">
                Printed with ❤️️️ at our facility in South Carolina.
              </p>
            </div>
          </div>

          <CopyRights />
        </Container>
      </footer>
    </>
  );
};

export default Footer;
