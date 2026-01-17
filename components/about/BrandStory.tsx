"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Users, TrendingUp } from "lucide-react";

const BrandStory: React.FC = () => {
    const stats = [
        { icon: Award, label: "Years of Excellence", value: "10+" },
        { icon: Users, label: "Happy Customers", value: "5,000+" },
        { icon: TrendingUp, label: "Items Cleaned", value: "50,000+" },
    ];

    return (
        <section className="py-20 lg:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Story Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--navy-primary)] mb-6 font-[var(--font-heading)]">
                            Our Story
                        </h2>
                        <div className="space-y-4 text-[var(--gray-dark)] leading-relaxed">
                            <p>
                                CleanCare was founded with a simple mission: to provide Abuja residents with
                                premium dry-cleaning and laundry services that combine traditional craftsmanship
                                with modern technology.
                            </p>
                            <p>
                                Over the past decade, we've grown from a small neighborhood dry cleaner to
                                one of Abuja's most trusted garment care providers. Our commitment to quality,
                                reliability, and customer satisfaction has earned us thousands of loyal customers.
                            </p>
                            <p>
                                We believe that every garment tells a story, and our job is to help you keep
                                those stories looking their best. From everyday wear to special occasion pieces,
                                we treat each item with the care and attention it deserves.
                            </p>
                        </div>

                        {/* Mission & Vision */}
                        <div className="mt-8 p-6 rounded-2xl bg-[var(--off-white)] border-2 border-[var(--blue-accent)]">
                            <h3 className="text-xl font-bold text-[var(--navy-primary)] mb-3">
                                Our Mission
                            </h3>
                            <p className="text-[var(--gray-dark)]">
                                To deliver exceptional garment care services that exceed expectations, using
                                eco-friendly practices and cutting-edge technology while maintaining the personal
                                touch that makes CleanCare special.
                            </p>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        {stats.map((stat, index) => {
                            const IconComponent = stat.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="flex items-center space-x-4 p-6 rounded-2xl bg-white border-2 border-[var(--gray-light)] hover:border-[var(--blue-accent)] transition-colors"
                                >
                                    <div className="w-16 h-16 rounded-full bg-gradient-navy-blue flex items-center justify-center flex-shrink-0">
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold text-[var(--navy-primary)]">{stat.value}</p>
                                        <p className="text-[var(--gray-dark)]">{stat.label}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default BrandStory;
