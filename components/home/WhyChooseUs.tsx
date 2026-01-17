"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Clock, Award, Leaf, Truck, Star } from "lucide-react";

const features = [
    {
        icon: Shield,
        title: "Quality Guaranteed",
        description: "We stand behind our work with a 100% satisfaction guarantee on all services.",
    },
    {
        icon: Clock,
        title: "Same-Day Service",
        description: "Express service available for urgent cleaning needs with quick turnaround.",
    },
    {
        icon: Award,
        title: "Expert Team",
        description: "Professionally trained staff with years of experience in garment care.",
    },
    {
        icon: Leaf,
        title: "Eco-Friendly",
        description: "We use environmentally safe cleaning products that are gentle on fabrics.",
    },
    {
        icon: Truck,
        title: "Free Pickup & Delivery",
        description: "Convenient pickup and delivery service across Abuja at no extra cost.",
    },
    {
        icon: Star,
        title: "Premium Care",
        description: "White glove service with attention to every detail of your garments.",
    },
];

const WhyChooseUs: React.FC = () => {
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
                        Experience the difference with our premium laundry and dry-cleaning services
                    </p>
                </motion.div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const IconComponent = feature.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="relative p-8 rounded-2xl bg-[var(--off-white)] hover:bg-white border-2 border-transparent hover:border-[var(--blue-accent)] transition-all duration-300 hover:shadow-lg">
                                    {/* Icon */}
                                    <div className="w-16 h-16 rounded-full bg-gradient-navy-blue flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-xl font-bold text-[var(--navy-primary)] mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-[var(--gray-dark)] leading-relaxed">
                                        {feature.description}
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

export default WhyChooseUs;
