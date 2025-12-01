import { Link } from "react-router-dom";

const navItems = [
  { type: "select", label: "Resources" },
  { type: "link", label: "Success stories", path: "/success" },
  { type: "select", label: "Company" },
  { type: "link", label: "Pricing", path: "/pricing" },
];
const NavbarLinks = ({ className = "" }) => {
  return (
    <ul className={`flex flex-col lg:flex-row gap-5 ${className}`}>
      {navItems.map((item, idx) => (
        <li key={idx} className="hover:opacity-60">
          {item.type === "link" ? (
            <Link to={item.path || ""}>{item.label}</Link>
          ) : (
            <select className="outline-none">
              <option hidden>{item.label}</option>
            </select>
          )}
        </li>
      ))}
    </ul>
  );
};

export default NavbarLinks;
