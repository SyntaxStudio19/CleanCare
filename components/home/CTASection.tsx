"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { BUSINESS_INFO } from "@/lib/constants";
import BookingModal from "@/components/contact/BookingModal";

const CTASection: React.FC = () => {
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    return (
        <section className="py-20 lg:py-32 bg-white border-t border-[var(--gray-light)]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Headline */}
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 font-[var(--font-heading)] text-[var(--navy-primary)]">
                        Ready to Experience Premium Care?
                    </h2>

                    {/* Subheading */}
                    <p className="text-lg sm:text-xl text-[var(--gray-dark)] mb-10 max-w-3xl mx-auto leading-relaxed">
                        Book your first service today and discover why thousands of customers trust CleanCare
                        for their laundry and dry-cleaning needs.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                        <Button variant="white" size="lg" className="group" onClick={() => setIsBookingModalOpen(true)}>
                            Book Service Now
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <a
                            href={`tel:${BUSINESS_INFO.contact.phones.primaryRaw}`}
                            className="inline-flex items-center space-x-2"
                        >
                            <Button variant="white" size="lg">
                                <Phone className="w-5 h-5 mr-2" />
                                Call Us Now
                            </Button>
                        </a>
                    </div>

                    {/* Trust Badge */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[var(--off-white)] border-2 border-[var(--blue-accent)]"
                    >
                        <svg
                            className="w-6 h-6 text-[var(--blue-accent)]"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path
                                fillRule="evenodd"
                                d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                            />
                        </svg>
                        <span className="text-sm font-medium text-[var(--navy-primary)]">
                            100% Satisfaction Guaranteed • Free Pickup & Delivery
                        </span>
                    </motion.div>
                </motion.div>
            </div>

            {/* Booking Modal */}
            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
            />
        </section>
    );
};

export default CTASection;
