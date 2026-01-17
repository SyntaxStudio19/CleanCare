"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Heart, Leaf, Users, Zap, Shield } from "lucide-react";

const CompanyValues: React.FC = () => {
    const values = [
        {
            icon: Award,
            title: "Quality Excellence",
            description: "We maintain the highest standards in every service we provide, ensuring your garments receive premium care.",
        },
        {
            icon: Shield,
            title: "Reliability",
            description: "Consistent, dependable service you can count on. We deliver on our promises, every single time.",
        },
        {
            icon: Leaf,
            title: "Eco-Friendly",
            description: "Committed to sustainable practices with environmentally safe cleaning products and processes.",
        },
        {
            icon: Heart,
            title: "Customer-First",
            description: "Your satisfaction is our priority. We go above and beyond to exceed your expectations.",
        },
        {
            icon: Zap,
            title: "Innovation",
            description: "Embracing modern technology and techniques to provide efficient, effective garment care.",
        },
        {
            icon: Users,
            title: "Trust & Integrity",
            description: "Building lasting relationships through honest, transparent service and fair pricing.",
        },
    ];

    return (
        <section className="py-20 lg:py-32 bg-[var(--off-white)]">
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
                        Our Core Values
                    </h2>
                    <p className="text-lg text-[var(--gray-dark)] max-w-2xl mx-auto">
                        The principles that guide everything we do at CleanCare
                    </p>
                </motion.div>

                {/* Values Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {values.map((value, index) => {
                        const IconComponent = value.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="h-full p-6 rounded-2xl bg-white border-2 border-[var(--gray-light)] hover:border-[var(--blue-accent)] transition-all duration-300 hover:shadow-lg">
                                    {/* Icon */}
                                    <div className="w-14 h-14 rounded-full bg-gradient-navy-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                        <IconComponent className="w-7 h-7 text-white" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-bold text-[var(--navy-primary)] mb-3">
                                        {value.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-[var(--gray-dark)] leading-relaxed">
                                        {value.description}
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

export default CompanyValues;
