import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";

export function GlassNavbar() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);

    // Track last scroll position to determine direction
    const [lastScrollY, setLastScrollY] = useState(0);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = lastScrollY;
        // Check if scrolling down and scrolled at least 150px
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
        setLastScrollY(latest);
    });

    // Dash array values for each button index (0-3)
    const dashArrays = [
        "0 2 8 73.3 8 10.7",
        "0 12.6 9.5 49.3 9.5 31.6",
        "0 24.5 8.5 27.5 8.5 55.5",
        "0 34.7 6.9 10.2 6.9 76"
    ];

    const items = [
        { name: "Home", href: "/" },
        { name: "Contact", href: "/contact" },
        { name: "About", href: "/about" },
        { name: "FAQ", href: "/#faq" }
    ];

    return (
        <motion.div
            variants={{
                visible: { y: 0, opacity: 1 },
                hidden: { y: -100, opacity: 0 }
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
        >
            <div className="relative w-[500px] h-[60px]">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-md flex flex-row justify-around items-center p-2 rounded-xl border border-white/5 shadow-lg shadow-black/5">
                    {items.map((item, index) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="px-6 py-2 text-white cursor-pointer transition-colors duration-200 hover:bg-white/10 rounded-lg text-sm font-medium tracking-wide uppercase relative z-10"
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            {item.name}
                        </Link>
                    ))}

                    <svg
                        className="absolute inset-0 pointer-events-none"
                        overflow="visible"
                        width="500"
                        height="60"
                        viewBox="0 0 500 60"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <rect
                            className="transition-[stroke-dasharray,stroke-dashoffset] duration-500 ease-in-out"
                            pathLength="100"
                            x="0"
                            y="0"
                            width="500"
                            height="60"
                            fill="transparent"
                            strokeWidth="1"
                            stroke="#ffffff3f"
                            rx="12"
                            style={{
                                strokeDashoffset: hoveredIndex !== null ? 0 : 5,
                                strokeDasharray: hoveredIndex !== null ? dashArrays[hoveredIndex] : "0 0 10 40 10 40",
                            }}
                        />
                    </svg>
                </div>
            </div>
        </motion.div>
    );
}
