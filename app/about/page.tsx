"use client";

import { GlassNavbar } from "@/components/ui/glass-navbar";
import { RevealText } from "@/components/ui/reveal-text";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { CounterItem } from "@/components/ui/counter-item";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function AboutCard({ title, children, className }: { title: string, children: React.ReactNode, className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className={cn(
                "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl",
                "hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300",
                className
            )}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
                <div className="text-white/70 leading-relaxed font-light">
                    {children}
                </div>
            </div>
        </motion.div>
    );
}

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#030303] text-white relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-[#030303] to-rose-900/20 pointer-events-none" />
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[120px] pointer-events-none" />

            <GlassNavbar />

            <div className="container mx-auto px-4 py-32 relative z-10">
                {/* Header */}
                <div className="flex flex-col items-center justify-center mb-20">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                        <RevealText
                            text="WHO"
                            fontSize="text-6xl sm:text-7xl md:text-8xl"
                            textColor="text-white"
                            overlayColor="text-indigo-500"
                        />
                        <RevealText
                            text="WE"
                            fontSize="text-6xl sm:text-7xl md:text-8xl"
                            textColor="text-white"
                            overlayColor="text-purple-500"
                        />
                        <RevealText
                            text="ARE"
                            fontSize="text-6xl sm:text-7xl md:text-8xl"
                            textColor="text-white"
                            overlayColor="text-rose-500"
                        />
                    </div>
                </div>

                {/* Main Content Card */}
                <div className="max-w-4xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 backdrop-blur-2xl shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                            <span className="text-9xl font-bold">?</span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-rose-300">
                            About Calistic Media
                        </h2>

                        <div className="text-lg md:text-xl text-white/80 leading-relaxed space-y-6">
                            <TextGenerateEffect
                                words="We are India's premier influencer marketing agency, bridging the gap between brands and their audiences through authentic, engaging content and strategic influencer partnerships. We serve Pan India."
                            />
                            <TextGenerateEffect
                                words="Founded on the principle that every brand has a unique story to tell, we specialize in crafting customized campaigns that resonate with your target audience. Our team of creative professionals and marketing strategists work tirelessly to ensure your brand stands out in the digital landscape."
                                className="mt-4"
                            />
                        </div>
                    </motion.div>
                </div>

                {/* Sub Cards Grid */}
                {/* Outreach Card - Centered */}
                <div className="max-w-xl mx-auto mb-16">
                    <AboutCard title="Outreach" className="bg-indigo-500/5 border-indigo-500/20 text-center">
                        <div className="flex flex-col items-center justify-center py-6">
                            <CounterItem
                                num={10000}
                                suffix="+"
                                label1="Creators"
                                className="scale-125"
                            />
                        </div>
                    </AboutCard>
                </div>

                {/* Excellence, Innovation, Results Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {/* Excellence Card */}
                    <AboutCard title="Excellence">
                        <TextGenerateEffect words="We strive for perfection in every campaign and content piece we create" />
                    </AboutCard>

                    {/* Innovation Card */}
                    <AboutCard title="Innovation">
                        <TextGenerateEffect words="Staying ahead with cutting-edge strategies and creative approaches" />
                    </AboutCard>

                    {/* Results Card */}
                    <AboutCard title="Results">
                        <TextGenerateEffect words="Data-driven decisions that deliver measurable ROI for our clients" />
                    </AboutCard>
                </div>
            </div>
        </main>
    );
}
