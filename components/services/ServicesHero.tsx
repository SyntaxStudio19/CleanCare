"use client";

import React from "react";
import { motion } from "framer-motion";

const ServicesHero: React.FC = () => {
    return (
        <section className="bg-white pt-32 pb-16 border-b border-[var(--gray-light)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    {/* Breadcrumb */}
                    <div className="flex items-center justify-center space-x-2 text-sm text-[var(--gray-medium)] mb-6">
                        <a href="/" className="hover:text-[var(--blue-accent)] transition-colors">
                            Home
                        </a>
                        <span>/</span>
                        <span className="text-[var(--navy-primary)] font-medium">Services</span>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--navy-primary)] mb-6 font-[var(--font-heading)]">
                        Our Premium Services
                    </h1>

                    {/* Description */}
                    <p className="text-lg sm:text-xl text-[var(--gray-dark)] max-w-3xl mx-auto leading-relaxed">
                        Experience professional dry-cleaning and laundry services with white glove care.
                        From everyday garments to specialty items, we handle everything with expertise.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesHero;
