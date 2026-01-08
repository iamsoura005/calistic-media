"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const services = [
    {
        title: "Customized Content Creation",
        description: "Bespoke content strategies designed to resonate with your target audience. We create compelling narratives that bring your brand story to life across digital platforms.",
        tags: ["Storytelling", "Brand Narrative", "Digital Strategy", "Engagement Optimization"],
        gradient: "from-indigo-500/10 via-purple-500/10 to-transparent",
    },
    {
        title: "Influencer Campaign",
        description: "End-to-end influencer marketing campaigns that connect your brand with the right voices. We manage relationships, strategy, and execution for maximum impact.",
        tags: ["Influencer Strategy", "Creator Management", "Campaign Execution", "Performance Analytics"],
        gradient: "from-rose-500/10 via-orange-500/10 to-transparent",
    },
];

export function ServicesSection() {
    return (
        <section className="relative py-20 px-4 md:px-6 overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#030303] via-black to-[#030303] -z-10" />
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-rose-500/20 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold text-white tracking-tight"
                    >
                        What We Offer
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-white/60 text-lg max-w-2xl mx-auto"
                    >
                        Comprehensive influencer marketing solutions designed to elevate your brand
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -5 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className={cn(
                                "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8",
                                "backdrop-blur-xl transition-all duration-300",
                                "hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-indigo-500/10"
                            )}
                        >
                            {/* Card Gradient Overlay */}
                            <div className={cn(
                                "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                                service.gradient
                            )} />

                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-white transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-white/70 mb-8 leading-relaxed">
                                    {service.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {service.tags.map((tag, tagIndex) => (
                                        <span
                                            key={tagIndex}
                                            className="text-xs font-medium px-3 py-1 rounded-full bg-white/10 text-white/80 border border-white/5 group-hover:bg-white/20 group-hover:border-white/10 transition-colors"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
