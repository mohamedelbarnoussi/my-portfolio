import { FaBars } from "react-icons/fa";
import { HiX } from "react-icons/hi";
import { useState } from "react";
import TooltipLink from "../TooltipLink";
import "./styles.scss";

const data = [
    { label: "HOME", to: "/" },
    { label: "ABOUT ME", to: "/about" },
    { label: "SKILLS", to: "/skills" },
    { label: "CONTACT", to: "/contact" },
    { label: "RESUME", to: "/resume" },
    { label: "PORTFOLIO", to: "/portfolio" }
];

function Navbar() {
    const [toggleIcon, setToggleIcon] = useState(false);
    const handleToggleIcon = () => setToggleIcon(!toggleIcon);

    return (
        <div>
            <nav className="navbar">
                <ul className={`navBar__container__menu ${toggleIcon ? "active" : ""}`}>
                    {data.map((item) => (
                        <li key={item.to} className="navBar__container__menu__item">
                            <TooltipLink
                                to={item.to}
                                end={item.to === "/"}
                                label={item.label}
                                className="navBar__container__menu__item__links"
                                onClick={() => setToggleIcon(false)}
                            />
                        </li>
                    ))}
                </ul>

                <div className="nav-icon" onClick={handleToggleIcon}>
                    {toggleIcon ? <HiX size={30} /> : <FaBars size={30} />}
                </div>
            </nav>
        </div>
    );
}

export default Navbar;