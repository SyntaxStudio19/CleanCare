"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";

interface ServiceDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    service: {
        name: string;
        description: string;
        features: string[];
        startingPrice: number;
        turnaround: string;
    } | null;
}

const ServiceDetailsModal: React.FC<ServiceDetailsModalProps> = ({
    isOpen,
    onClose,
    service,
}) => {
    if (!service) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.2 }}
                            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                        >
                            {/* Header */}
                            <div className="sticky top-0 bg-white border-b border-[var(--gray-light)] p-6 flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-[var(--navy-primary)] font-[var(--font-heading)]">
                                    {service.name}
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 rounded-lg hover:bg-[var(--off-white)] transition-colors"
                                    aria-label="Close modal"
                                >
                                    <X className="w-6 h-6 text-[var(--gray-dark)]" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6 space-y-6">
                                {/* Description */}
                                <div>
                                    <h3 className="text-lg font-bold text-[var(--navy-primary)] mb-2">
                                        Service Description
                                    </h3>
                                    <p className="text-[var(--gray-dark)] leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Features */}
                                <div>
                                    <h3 className="text-lg font-bold text-[var(--navy-primary)] mb-3">
                                        What's Included
                                    </h3>
                                    <ul className="space-y-2">
                                        {service.features.map((feature, index) => (
                                            <li key={index} className="flex items-start space-x-3">
                                                <CheckCircle className="w-5 h-5 text-[var(--blue-accent)] mt-0.5 flex-shrink-0" />
                                                <span className="text-[var(--gray-dark)]">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Pricing & Turnaround */}
                                <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-[var(--off-white)] border border-[var(--gray-light)]">
                                    <div>
                                        <p className="text-sm text-[var(--gray-medium)] mb-1">Starting Price</p>
                                        <p className="text-2xl font-bold text-[var(--navy-primary)]">
                                            {service.startingPrice === 0 ? "Free" : `₦${service.startingPrice.toLocaleString()}`}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-[var(--gray-medium)] mb-1 flex items-center space-x-1">
                                            <Clock className="w-4 h-4" />
                                            <span>Turnaround Time</span>
                                        </p>
                                        <p className="text-xl font-bold text-[var(--navy-primary)]">
                                            {service.turnaround}
                                        </p>
                                    </div>
                                </div>

                                {/* CTA */}
                                <div className="pt-4">
                                    <Button variant="primary" size="lg" className="w-full">
                                        Book This Service
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ServiceDetailsModal;
