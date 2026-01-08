"use client";

import { GlassNavbar } from "@/components/ui/glass-navbar";
import { RevealText } from "@/components/ui/reveal-text";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { SocialLinks } from "@/components/ui/social-links";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

function ContactCard({ title, children, className, icon: Icon }: { title: string, children: React.ReactNode, className?: string, icon?: any }) {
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
            <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-4 mb-6">
                    {Icon && (
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
                            <Icon className="w-6 h-6 text-indigo-400" />
                        </div>
                    )}
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                </div>
                <div className="text-white/70 leading-relaxed font-light flex-grow">
                    {children}
                </div>
            </div>
        </motion.div>
    );
}

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#030303] text-white relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-rose-900/20 via-[#030303] to-indigo-900/20 pointer-events-none" />
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

            <GlassNavbar />

            <div className="container mx-auto px-4 py-32 relative z-10">
                {/* Header */}
                <div className="flex flex-col items-center justify-center mb-20">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                        <RevealText
                            text="GET"
                            fontSize="text-6xl sm:text-7xl md:text-8xl"
                            textColor="text-white"
                            overlayColor="text-indigo-500"
                        />
                        <RevealText
                            text="IN"
                            fontSize="text-6xl sm:text-7xl md:text-8xl"
                            textColor="text-white"
                            overlayColor="text-purple-500"
                        />
                        <RevealText
                            text="TOUCH"
                            fontSize="text-6xl sm:text-7xl md:text-8xl"
                            textColor="text-white"
                            overlayColor="text-rose-500"
                        />
                    </div>
                    <div className="mt-8 text-center max-w-2xl mx-auto">
                        <TextGenerateEffect words="Ready to elevate your brand? Connect with us to start your journey." className="text-xl text-white/60" />
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
                    {/* Address Card */}
                    <ContactCard title="Visit Us" icon={MapPin} className="lg:col-span-1">
                        <p className="mb-4">Come say hello at our office HQ.</p>
                        <p className="text-white font-medium">117 B, Jodhpur Park</p>
                        <p>Kolkata 700068</p>
                        <p className="text-sm mt-2 text-white/50">Near Dhakuria Bus Stand, Opp Jodhpur Park Girls School, Beside Indian Bank, Gita Bhaban.</p>
                    </ContactCard>

                    {/* Contact Info Card */}
                    <ContactCard title="Contact Info" icon={Phone} className="lg:col-span-1">
                        <div className="space-y-4">
                            <div>
                                <p className="mb-1 text-sm text-white/50">Phone</p>
                                <a href="tel:8240721057" className="text-lg font-medium hover:text-indigo-400 transition-colors">8240721057</a>
                            </div>
                            <div>
                                <p className="mb-1 text-sm text-white/50">Email</p>
                                <a href="mailto:calisticproduction@gmail.com" className="text-lg font-medium hover:text-indigo-400 transition-colors">calisticproduction@gmail.com</a>
                            </div>
                        </div>
                    </ContactCard>

                    {/* Business Hours Card */}
                    <ContactCard title="Business Hours" icon={Clock} className="lg:col-span-1">
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span>Monday - Friday</span>
                                <span className="text-white font-medium">10:00 AM - 7:00 PM</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Saturday</span>
                                <span className="text-white font-medium">11:00 AM - 5:00 PM</span>
                            </div>
                            <div className="flex justify-between text-rose-400">
                                <span>Sunday</span>
                                <span>Closed</span>
                            </div>
                        </div>
                    </ContactCard>
                </div>

                {/* Social Connect */}
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 backdrop-blur-2xl text-center"
                    >
                        <h3 className="text-2xl font-bold mb-8">Connect on Social Media</h3>
                        <div className="flex justify-center">
                            <SocialLinks />
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
