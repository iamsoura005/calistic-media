"use client";

import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

export function CounterItem({
    num,
    suffix,
    label1,
    label2,
    className,
    initial = 0,
    format
}: {
    num: number;
    suffix: string;
    label1: string;
    label2?: string;
    className?: string;
    initial?: number;
    format?: (value: number) => string;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const count = useMotionValue(initial);
    const displayValue = useTransform(count, (latest) => {
        if (format) {
            return format(latest);
        }
        if (num > 1000) return Math.round(latest).toLocaleString();
        return Math.round(latest).toString();
    });

    useEffect(() => {
        if (isInView) {
            animate(count, num, { duration: 2.5, ease: "easeOut" });
        }
    }, [isInView, num, count]);

    return (
        <div ref={ref} className={`flex flex-col items-center justify-center text-center ${className}`}>
            <motion.div className="flex items-baseline gap-1">
                <motion.span className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
                    {displayValue}
                </motion.span>
                <span className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
                    {suffix}
                </span>
            </motion.div>
            <div className="flex flex-col mt-2 gap-0.5">
                <span className="text-sm font-medium text-white/80 tracking-wide">{label1}</span>
                {label2 && <span className="text-xs text-white/40 tracking-wider uppercase">{label2}</span>}
            </div>
        </div>
    );
}
