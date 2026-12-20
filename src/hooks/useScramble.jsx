import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

const toChars = (text) =>
    text.split("").map((char) => ({ char, scrambling: false }));

export default function useScramble(text, { duration = 450, swapEvery = 35 } = {}) {
    const [chars, setChars] = useState(() => toChars(text));
    const frameRef = useRef(null);

    const stop = useCallback(() => cancelAnimationFrame(frameRef.current), []);

    // back to the original text, cancelling any running animation
    const reset = useCallback(() => {
        stop();
        setChars(toChars(text));
    }, [stop, text]);

    useEffect(() => {
        setChars(toChars(text));
        return stop;
    }, [text, stop]);

    const start = useCallback(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        stop();
        const letters = text.split("");
        const total = letters.length;
        const startTime = performance.now();

        // each letter settles at its own time, mostly left to right
        const settleAt = letters.map(
            (_, i) => (i / total) * duration * 0.6 + Math.random() * duration * 0.4
        );

        let lastSwap = 0;
        let current = letters.map(randomGlyph);

        const tick = (now) => {
            const elapsed = now - startTime;

            if (now - lastSwap > swapEvery) {
                current = letters.map(randomGlyph);
                lastSwap = now;
            }

            setChars(
                letters.map((char, i) =>
                    char === " " || elapsed >= settleAt[i]
                        ? { char, scrambling: false }
                        : { char: current[i], scrambling: true }
                )
            );

            if (elapsed < duration) {
                frameRef.current = requestAnimationFrame(tick);
            } else {
                setChars(toChars(text));
            }
        };

        frameRef.current = requestAnimationFrame(tick);
    }, [text, duration, swapEvery, stop]);

    return { chars, start, reset };
}