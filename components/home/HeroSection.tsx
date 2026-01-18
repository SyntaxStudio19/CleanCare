"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import BookingModal from "@/components/contact/BookingModal";

const HeroSection: React.FC = () => {
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    const scrollToServices = () => {
        const servicesSection = document.getElementById("services");
        if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
            {/* Video Background - Hidden, keeping structure for future use */}
            <div className="absolute inset-0 z-0 hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    poster="/images/hero-fallback.jpg"
                >
                    <source src="/videos/hero-background.mp4" type="video/mp4" />
                </video>
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--navy-dark)]/80 to-[var(--navy-primary)]/70" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* Tagline */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-navy-blue mb-6"
                    >
                        <Sparkles className="w-4 h-4 text-white" />
                        <span className="text-sm font-bold text-white uppercase tracking-wide">
                            White Glove Service
                        </span>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--navy-primary)] mb-6 font-[var(--font-heading)] leading-tight"
                    >
                        Premium Dry-Cleaning
                        <br />
                        <span className="text-gradient bg-gradient-to-r from-[var(--blue-accent)] to-[var(--navy-primary)] bg-clip-text text-transparent">
                            & Laundry Services
                        </span>
                    </motion.h1>

                    {/* Subheading */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="text-lg sm:text-xl md:text-2xl text-[var(--gray-dark)] mb-10 max-w-3xl mx-auto leading-relaxed"
                    >
                        Experience luxury care for your garments with our professional team.
                        Same-day express service, pickup & delivery across Abuja.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Button variant="white" size="lg" className="group" onClick={() => setIsBookingModalOpen(true)}>
                            Book Service Now
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button
                            variant="white"
                            size="lg"
                            onClick={scrollToServices}
                        >
                            View Services
                        </Button>
                    </motion.div>

                    {/* Trust Indicators */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
                    >
                        <div className="text-center">
                            <div className="text-3xl sm:text-4xl font-bold text-[var(--navy-primary)] mb-2">
                                10+
                            </div>
                            <div className="text-sm text-[var(--gray-dark)]">Years of Excellence</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl sm:text-4xl font-bold text-[var(--navy-primary)] mb-2">
                                50K+
                            </div>
                            <div className="text-sm text-[var(--gray-dark)]">Items Cleaned</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl sm:text-4xl font-bold text-[var(--navy-primary)] mb-2">
                                5K+
                            </div>
                            <div className="text-sm text-[var(--gray-dark)]">Happy Customers</div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-6 h-10 border-2 border-[var(--navy-primary)]/50 rounded-full flex items-start justify-center p-2"
                >
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1.5 h-1.5 bg-[var(--navy-primary)] rounded-full"
                    />
                </motion.div>
            </motion.div>

            {/* Booking Modal */}
            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
            />
        </section>
    );
};

export default HeroSection;
