"use client";
import { useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useRef } from "react";

export const TextGenerateEffect = ({
    words,
    className,
}: {
    words: string;
    className?: string;
}) => {
    const scope = useRef(null);
    const isInView = useInView(scope, { once: true });
    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        }
    }, [isInView, controls]);

    const wordsArray = words.split(" ");

    return (
        <motion.div ref={scope} className={className}>
            {wordsArray.map((word, idx) => {
                return (
                    <motion.span
                        key={word + idx}
                        className="opacity-0 dark:text-white text-black"
                        variants={{
                            visible: { opacity: 1 },
                            hidden: { opacity: 0 }
                        }}
                        initial="hidden"
                        animate={controls}
                        transition={{
                            duration: 2,
                            delay: idx * 0.1, // Stagger effect
                        }}
                        style={{ display: "inline-block", marginRight: "0.3em" }}
                    >
                        {word}
                    </motion.span>
                );
            })}
        </motion.div>
    );
};
