"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

const LocationsSection: React.FC = () => {
    const getDirectionsLink = (lat: number, lng: number) => {
        return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    };

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl sm:text-4xl font-bold text-[var(--navy-primary)] mb-4 font-[var(--font-heading)]">
                        Our Locations
                    </h2>
                    <p className="text-[var(--gray-dark)]">
                        Visit us at any of our convenient locations in Abuja
                    </p>
                </motion.div>

                {/* Locations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {BUSINESS_INFO.locations.map((location, index) => (
                        <motion.div
                            key={location.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="h-full p-8 rounded-2xl bg-white border-2 border-[var(--gray-light)] hover:border-[var(--blue-accent)] transition-all duration-300 hover:shadow-lg">
                                {/* Location Icon */}
                                <div className="w-14 h-14 rounded-full bg-gradient-navy-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <MapPin className="w-7 h-7 text-white" />
                                </div>

                                {/* Location Name */}
                                <h3 className="text-2xl font-bold text-[var(--navy-primary)] mb-4">
                                    {location.name}
                                </h3>

                                {/* Address */}
                                <p className="text-[var(--gray-dark)] mb-2 leading-relaxed">
                                    {location.address}
                                </p>
                                <p className="text-[var(--gray-medium)] mb-6">
                                    {location.city}, {location.state}
                                </p>

                                {/* Get Directions Button */}
                                <a
                                    href={getDirectionsLink(location.coordinates.lat, location.coordinates.lng)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg bg-[var(--blue-accent)] text-white hover:bg-[var(--navy-primary)] transition-colors font-medium"
                                >
                                    <span>Get Directions</span>
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LocationsSection;
