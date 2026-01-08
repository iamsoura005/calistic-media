"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ChevronRight, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface LeadPopupProps {
    isOpen: boolean;
    onClose: () => void;
}

export function LeadPopup({ isOpen, onClose }: LeadPopupProps) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        company: "",
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = () => {
        if (formData.name && formData.phone) {
            setStep(2);
        }
    };

    const handleSubmit = () => {
        console.log("Submitting:", formData);
        onClose();
        setTimeout(() => setStep(1), 500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
                        onClick={onClose}
                    />

                    {/* Card Container */}
                    <div className="fixed inset-0 z-[101] flex items-center justify-center pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="w-[90%] max-w-md pointer-events-auto"
                        >
                            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-lg p-8 shadow-2xl">
                                {/* Close Button */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors rounded-full hover:bg-white/10"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                <div className="relative z-10">
                                    <h2 className="text-2xl font-bold text-white mb-2">
                                        Lets Scale Your Brand
                                    </h2>
                                    <p className="text-white/60 text-sm mb-6 leading-relaxed">
                                        Get a free consultation and customized influencer strategy.
                                    </p>

                                    <AnimatePresence mode="wait">
                                        {step === 1 ? (
                                            <motion.div
                                                key="step1"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                transition={{ duration: 0.3 }}
                                                className="space-y-4"
                                            >
                                                <div className="space-y-1.5">
                                                    <label className="text-xs font-medium text-white/70 ml-1 uppercase tracking-wider">Your Name</label>
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        placeholder="Enter your name"
                                                        value={formData.name}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all duration-300"
                                                    />
                                                </div>
                                                <div className="space-y-1.5">
                                                    <label className="text-xs font-medium text-white/70 ml-1 uppercase tracking-wider">Phone number</label>
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        placeholder="Enter phone number"
                                                        value={formData.phone}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all duration-300"
                                                    />
                                                </div>

                                                <button
                                                    onClick={handleNext}
                                                    disabled={!formData.name || !formData.phone}
                                                    className={cn(
                                                        "w-full mt-2 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 border border-transparent",
                                                        formData.name && formData.phone
                                                            ? "bg-white text-black hover:bg-white/90 shadow-lg shadow-white/10"
                                                            : "bg-white/5 text-white/30 cursor-not-allowed border-white/5"
                                                    )}
                                                >
                                                    Next Step
                                                    <ChevronRight className="w-4 h-4" />
                                                </button>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="step2"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                transition={{ duration: 0.3 }}
                                                className="space-y-4"
                                            >
                                                <div className="space-y-1.5">
                                                    <label className="text-xs font-medium text-white/70 ml-1 uppercase tracking-wider">Email</label>
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        placeholder="Enter your email"
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all duration-300"
                                                    />
                                                </div>
                                                <div className="space-y-1.5">
                                                    <label className="text-xs font-medium text-white/70 ml-1 uppercase tracking-wider">Company Name</label>
                                                    <input
                                                        type="text"
                                                        name="company"
                                                        placeholder="Enter company name"
                                                        value={formData.company}
                                                        onChange={handleInputChange}
                                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all duration-300"
                                                    />
                                                </div>

                                                <button
                                                    onClick={handleSubmit}
                                                    className="w-full mt-2 py-3 bg-black/40 border border-white/20 backdrop-blur-md text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-black/60 hover:border-white/40 hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300"
                                                >
                                                    Send Request
                                                    <Send className="w-4 h-4" />
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
