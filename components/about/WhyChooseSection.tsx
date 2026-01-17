"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, MapPin, Clock, Smartphone } from "lucide-react";

const WhyChooseSection: React.FC = () => {
    const reasons = [
        {
            icon: CheckCircle,
            title: "Professional Expertise",
            description: "Our trained specialists have years of experience handling all fabric types and garment care needs.",
        },
        {
            icon: Smartphone,
            title: "Advanced Equipment",
            description: "State-of-the-art cleaning technology combined with traditional craftsmanship for superior results.",
        },
        {
            icon: MapPin,
            title: "Convenient Locations",
            description: "Two strategic locations in Abuja with free pickup and delivery across the city.",
        },
        {
            icon: Clock,
            title: "Flexible Scheduling",
            description: "Same-day express service available, with options to fit your busy lifestyle.",
        },
    ];

    return (
        <section className="py-20 lg:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--navy-primary)] mb-4 font-[var(--font-heading)]">
                        Why Choose CleanCare?
                    </h2>
                    <p className="text-lg text-[var(--gray-dark)] max-w-2xl mx-auto">
                        We're more than just a dry cleaner—we're your garment care partner
                    </p>
                </motion.div>

                {/* Reasons Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {reasons.map((reason, index) => {
                        const IconComponent = reason.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="flex items-start space-x-4 p-6 rounded-2xl bg-[var(--off-white)] border border-[var(--gray-light)]"
                            >
                                <div className="w-12 h-12 rounded-full bg-gradient-navy-blue flex items-center justify-center flex-shrink-0">
                                    <IconComponent className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-[var(--navy-primary)] mb-2">
                                        {reason.title}
                                    </h3>
                                    <p className="text-[var(--gray-dark)] leading-relaxed">
                                        {reason.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseSection;
