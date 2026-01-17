"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shirt, Sparkles, Zap, Truck, Droplet, Star, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";

// Icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Shirt,
    Sparkles,
    Zap,
    Truck,
    Droplet,
    Star,
};

const ServicesOverview: React.FC = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    return (
        <section id="services" className="py-20 lg:py-32 bg-[var(--off-white)]">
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
                        Our Premium Services
                    </h2>
                    <p className="text-lg text-[var(--gray-dark)] max-w-2xl mx-auto">
                        From everyday laundry to specialty cleaning, we handle your garments with expert care
                    </p>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                >
                    {SERVICES.map((service) => {
                        const IconComponent = iconMap[service.icon] || Sparkles;

                        return (
                            <motion.div key={service.id} variants={itemVariants}>
                                <Card hover className="h-full group">
                                    <CardHeader>
                                        <div className="w-14 h-14 rounded-full bg-gradient-navy-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                            <IconComponent className="w-7 h-7 text-white" />
                                        </div>
                                        <CardTitle className="text-xl mb-2">{service.name}</CardTitle>
                                        <CardDescription>{service.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-2">
                                            {service.features.map((feature, index) => (
                                                <li key={index} className="flex items-start space-x-2 text-sm text-[var(--gray-dark)]">
                                                    <span className="text-[var(--blue-accent)] mt-1">✓</span>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                    <CardFooter className="flex-col items-start space-y-2">
                                        <div className="flex items-baseline space-x-2">
                                            <span className="text-2xl font-bold text-[var(--navy-primary)]">
                                                ₦{service.startingPrice.toLocaleString()}
                                            </span>
                                            <span className="text-sm text-[var(--gray-medium)]">starting</span>
                                        </div>
                                        <div className="text-xs text-[var(--gray-medium)]">
                                            Turnaround: {service.turnaround}
                                        </div>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center mt-12"
                >
                    <Link href="/services">
                        <Button variant="primary" size="lg" className="group">
                            View All Services
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesOverview;
