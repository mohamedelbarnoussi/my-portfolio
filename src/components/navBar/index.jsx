import { Link } from "react-router-dom";
import { FaBars, FaReact } from "react-icons/fa";
import { HiX } from "react-icons/hi";
import { useState } from "react";
import './styles.scss'

const data = [
    {
        label: 'HOME',
        to: '/'
    },
    {
        label: 'ABOUT ME',
        to: '/about'
    },
    {
        label: 'SKILLS',
        to: '/skilles'
    },
    {
        label: 'CONTACT',
        to: '/contact'
    },
    {
        label: 'RESUME',
        to: '/resume'
    },
    {
        label: 'PORTFOLIO',
        to: '/portfolio'
    }
]
function Navbar() {
    const [toggleIcon,setToggleIcon]=useState(false);
    const handleToggleIcon=()=>{
        setToggleIcon(!toggleIcon)

    }
    return (
        <div>
            <nav className="navbar">
                <div className="navbar__container">
                    <Link to={'/'} className="navbar__container__logo">
                        <FaReact size={30} />


                    </Link>
                </div>
                <ul className={`navBar__container__menu ${toggleIcon ? 'active' : ''}`}>
                    {
                        data.map((item, key)=>(
                            <li key={key} className="navBar__container__menu__item">
                                <Link to={item.to} className="navBar__container__menu__item__links">{item.label}</Link>
                            </li>
                        ))
                    }

                </ul>
                <div className="nav-icon" onClick={handleToggleIcon}>{toggleIcon?<HiX size={30}/>:<FaBars size={30}/>}</div>

            </nav>

        </div>
    );
}

export default Navbar;