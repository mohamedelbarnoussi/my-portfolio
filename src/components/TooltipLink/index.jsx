import { NavLink } from "react-router-dom";
import useScramble from "../../hooks/useScramble";

function TooltipLink({ to, label, className = "", end = false, onClick }) {
    const { chars, start, reset } = useScramble(label);

    return (
        <NavLink
            to={to}
            end={end}
            className={({ isActive }) => `${className} ${isActive ? "active" : ""}`}
            onClick={onClick}
            onMouseEnter={start}
            onMouseLeave={reset}
            onFocus={start}
            onBlur={reset}
        >
            {/* main navbar text: never animated */}
            {label}

            {/* tooltip: the only animated part */}
            <span className="link-tooltip" aria-hidden="true">
                <span className="link-tooltip__inner">
                    {/* invisible real text: keeps the tooltip width fixed */}
                    <span className="link-tooltip__sizer">{label}</span>

                    <span className="link-tooltip__text">
                        {chars.map((c, i) => (
                            <span
                                key={i}
                                className={`link-tooltip__char ${c.scrambling ? "is-scrambling" : ""}`}
                            >
                                {c.char}
                            </span>
                        ))}
                    </span>
                </span>
            </span>
        </NavLink>
    );
}

export default TooltipLink;