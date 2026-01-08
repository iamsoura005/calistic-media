"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function GlassNavbar() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    // Dash array values for each button index (0-3)
    // Based on the CSS:
    // btn1 (Home): 0 2 8 73.3 8 10.7
    // btn2 (Contact): 0 12.6 9.5 49.3 9.5 31.6
    // btn3 (About): 0 24.5 8.5 27.5 8.5 55.5
    // btn4 (FAQ): 0 34.7 6.9 10.2 6.9 76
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
        <div className="fixed top-6 right-6 z-50">
            <div className="relative w-[400px] h-[60px]">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-md flex flex-row justify-around items-center p-2 rounded-xl">
                    {items.map((item, index) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="px-6 py-2 text-white cursor-pointer transition-colors duration-100 hover:bg-white/20 rounded-lg text-sm font-medium tracking-wide uppercase"
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            {item.name}
                        </Link>
                    ))}

                    <svg
                        className="absolute inset-0 pointer-events-none"
                        overflow="visible"
                        width="400"
                        height="60"
                        viewBox="0 0 400 60"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <rect
                            className="transition-[stroke-dasharray,stroke-dashoffset] duration-500 ease-in-out"
                            pathLength="100"
                            x="0"
                            y="0"
                            width="400"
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
        </div>
    );
}
