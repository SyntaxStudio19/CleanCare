"use client";

import React, { useState } from "react";
import ServicesHero from "@/components/services/ServicesHero";
import ServiceCard from "@/components/services/ServiceCard";
import ServiceDetailsModal from "@/components/services/ServiceDetailsModal";
import CTASection from "@/components/home/CTASection";
import { SERVICES } from "@/lib/constants";

export default function ServicesPage() {
    const [selectedService, setSelectedService] = useState<typeof SERVICES[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleViewDetails = (service: typeof SERVICES[0]) => {
        setSelectedService(service);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedService(null), 200);
    };

    return (
        <main className="min-h-screen bg-white">
            <ServicesHero />

            {/* Services Grid */}
            <section className="py-20 lg:py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {SERVICES.map((service) => (
                            <ServiceCard
                                key={service.id}
                                {...service}
                                onViewDetails={() => handleViewDetails(service)}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTASection />

            {/* Service Details Modal */}
            <ServiceDetailsModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                service={selectedService}
            />
        </main>
    );
}
