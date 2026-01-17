"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Shirt, Sparkles, Zap, Truck, Droplet, Star } from "lucide-react";
import Button from "@/components/ui/Button";

interface ServiceCardProps {
    id: string;
    name: string;
    icon: string;
    description: string;
    features: string[];
    startingPrice: number;
    turnaround: string;
    onViewDetails: () => void;
}

const iconMap: { [key: string]: any } = {
    Shirt,
    Sparkles,
    Zap,
    Truck,
    Droplet,
    Star,
};

const ServiceCard: React.FC<ServiceCardProps> = ({
    name,
    icon,
    description,
    features,
    startingPrice,
    turnaround,
    onViewDetails,
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const IconComponent = iconMap[icon] || Star;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="group"
        >
            <div className="h-full p-6 rounded-2xl bg-white border-2 border-[var(--gray-light)] hover:border-[var(--blue-accent)] transition-all duration-300 hover:shadow-lg">
                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-gradient-navy-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                </div>

                {/* Service Name */}
                <h3 className="text-xl font-bold text-[var(--navy-primary)] mb-2">
                    {name}
                </h3>

                {/* Description */}
                <p className="text-[var(--gray-dark)] mb-4 leading-relaxed">
                    {description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                    {features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-[var(--gray-dark)]">
                            <span className="text-[var(--blue-accent)] mt-1">✓</span>
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>

                {/* Pricing & Turnaround */}
                <div className="flex items-center justify-between mb-4 pt-4 border-t border-[var(--gray-light)]">
                    <div>
                        <p className="text-xs text-[var(--gray-medium)] mb-1">Starting from</p>
                        <p className="text-2xl font-bold text-[var(--navy-primary)]">
                            {startingPrice === 0 ? "Free" : `₦${startingPrice.toLocaleString()}`}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-[var(--gray-medium)] mb-1">Turnaround</p>
                        <p className="text-sm font-medium text-[var(--navy-primary)]">{turnaround}</p>
                    </div>
                </div>

                {/* CTA Button */}
                <Button
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={onViewDetails}
                >
                    View Details
                </Button>
            </div>
        </motion.div>
    );
};

export default ServiceCard;
