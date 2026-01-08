"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const testimonials = [
    {
        name: "Alex Rivera",
        role: "Marketing Director @ TechFlow",
        content: "Calistic Media completely transformed our digital presence. Their strategies are data-driven and the results speak for themselves.",
    },
    {
        name: "Sarah Chen",
        role: "Founder, Bloom & Wild",
        content: "The aesthetic capabilities of this team are unmatched. They didn't just market our brand; they elevated its entire visual identity.",
    },
    {
        name: "Marcus Johnson",
        role: "CEO, Nexus Systems",
        content: "We saw a 300% increase in qualified leads within the first quarter. Highly recommended for any B2B company looking to scale.",
    },
    {
        name: "Elena Rodriguez",
        role: "Creative Lead, Aura",
        content: "Professional, punctual, and innovative. They are always two steps ahead of current marketing trends.",
    },
    {
        name: "David Kim",
        role: "VP of Sales, FutureScale",
        content: "Finally, an agency that understands ROI. Every dollar spent with Calistic has brought us measurable returns.",
    },
];

export function Testimonials() {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 mb-16 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-6">
                    Trusted by Visionaries
                </h2>
                <p className="text-white/60 max-w-2xl mx-auto text-lg">
                    Join the ranks of high-growth companies that have scaled with our tailored strategies.
                </p>
            </div>

            {/* Marquee Container */}
            <div className="relative flex overflow-x-hidden group">
                {/* Gradient Masks */}
                <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-[#030303] to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-[#030303] to-transparent pointer-events-none" />

                {/* Animation Track */}
                <motion.div
                    className="flex whitespace-nowrap gap-6 py-4 w-max"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 30,
                        ease: "linear",
                        repeat: Infinity,
                        repeatType: "loop",
                    }}
                    style={{ width: "max-content" }}
                >
                    {/* We duplicate the items 4 times to ensure it's long enough for wide screens and smooth looping */}
                    {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((item, idx) => (
                        <div
                            key={idx}
                            className="w-[350px] md:w-[450px] shrink-0 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300 group-hover:bg-white/10"
                        >
                            <div className="flex flex-col h-full gap-6">
                                <p className="text-white/80 text-lg leading-relaxed whitespace-normal italic">
                                    "{item.content}"
                                </p>
                                <div className="mt-auto flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-rose-500 flex items-center justify-center text-sm font-bold text-white">
                                        {item.name.charAt(0)}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-white font-medium">{item.name}</span>
                                        <span className="text-white/40 text-sm">{item.role}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
