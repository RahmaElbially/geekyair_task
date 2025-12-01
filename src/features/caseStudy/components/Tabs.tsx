import { useState } from "react";
const Tabs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = [
    { name: "Obvi", logo: "landing/caseStudy/case1.webp" },
    { name: "Bulletproof", logo: "landing/caseStudy/case2.webp" },
    { name: "Boom", logo: "landing/caseStudy/case3.webp" },
    { name: "Orbit Baby", logo: "landing/caseStudy/case4.webp" },
  ];

  return (
    <div className="flex justify-between gap-5 border-b-2 border-[#C7C5D533] mt-10">
      {tabs.map((tab, index) => (
        <div
          key={tab.name}
          onClick={() => setActiveTab(index)}
          className="flex flex-col items-center cursor-pointer"
        >
          <img
            src={tab.logo}
            alt={tab.name}
            loading="lazy"
            className={`transition-opacity duration-300 ${
              activeTab === index ? "opacity-100" : "opacity-50"
            }`}
          />
          <span
            className={`mt-1 w-full h-0.5 transition-all duration-300 ${
              activeTab === index ? "bg-titleColor" : "bg-transparent"
            }`}
          ></span>
        </div>
      ))}
    </div>
  );
};

export default Tabs;
