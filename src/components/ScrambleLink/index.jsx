import { NavLink } from "react-router-dom";
import useScramble from "../../hooks/useScramble";

function ScrambleLink({ to, label, className = "", end = false, onClick }) {
    const { chars, start } = useScramble(label);

    return (
        <NavLink
            to={to}
            end={end}
            aria-label={label}
            className={({ isActive }) => `${className} ${isActive ? "active" : ""}`}
            onClick={onClick}
            onMouseEnter={start}
            onFocus={start}
        >
            {/* invisible copy of the real text: reserves the width so nothing shifts */}
            <span className="scramble__sizer" aria-hidden="true">{label}</span>

            {/* animated copy, laid on top of the sizer */}
            <span className="scramble__text" aria-hidden="true">
                {chars.map((c, i) => (
                    <span
                        key={i}
                        className={`scramble__char ${c.scrambling ? "is-scrambling" : ""}`}
                    >
                        {c.char}
                    </span>
                ))}
            </span>
        </NavLink>
    );
}

export default ScrambleLink;