"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import { getWhatsAppLink } from "@/lib/utils";

const ContactInfo: React.FC = () => {
    const contactMethods = [
        {
            icon: Phone,
            title: "Call Us",
            primary: BUSINESS_INFO.contact.phones.primary,
            secondary: BUSINESS_INFO.contact.phones.secondary,
            href: `tel:${BUSINESS_INFO.contact.phones.primaryRaw}`,
            description: "Mon-Sat, 9AM-7PM",
        },
        {
            icon: Mail,
            title: "Email Us",
            primary: BUSINESS_INFO.contact.email,
            secondary: null,
            href: `mailto:${BUSINESS_INFO.contact.email}`,
            description: "We'll respond within 24 hours",
        },
        {
            icon: MessageCircle,
            title: "WhatsApp",
            primary: BUSINESS_INFO.contact.whatsapp,
            secondary: null,
            href: getWhatsAppLink(BUSINESS_INFO.contact.whatsapp, "Hi! I'd like to book a service."),
            description: "Chat with us instantly",
        },
    ];

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {contactMethods.map((method, index) => {
                        const IconComponent = method.icon;
                        return (
                            <motion.a
                                key={index}
                                href={method.href}
                                target={method.icon === MessageCircle ? "_blank" : undefined}
                                rel={method.icon === MessageCircle ? "noopener noreferrer" : undefined}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group block p-6 rounded-2xl bg-white border-2 border-[var(--gray-light)] hover:border-[var(--blue-accent)] transition-all duration-300 hover:shadow-lg"
                            >
                                <div className="w-14 h-14 rounded-full bg-gradient-navy-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <IconComponent className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-[var(--navy-primary)] mb-2">
                                    {method.title}
                                </h3>
                                <p className="text-[var(--navy-primary)] font-medium mb-1">
                                    {method.primary}
                                </p>
                                {method.secondary && (
                                    <p className="text-[var(--gray-dark)] text-sm mb-2">
                                        {method.secondary}
                                    </p>
                                )}
                                <p className="text-sm text-[var(--gray-medium)]">
                                    {method.description}
                                </p>
                            </motion.a>
                        );
                    })}
                </div>

                {/* Operating Hours */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-8 p-6 rounded-2xl bg-[var(--off-white)] border border-[var(--gray-light)]"
                >
                    <div className="flex items-center space-x-3 mb-4">
                        <Clock className="w-6 h-6 text-[var(--blue-accent)]" />
                        <h3 className="text-xl font-bold text-[var(--navy-primary)]">Operating Hours</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[var(--gray-dark)]">
                        <div>
                            <p className="font-medium text-[var(--navy-primary)]">Monday - Friday</p>
                            <p>{BUSINESS_INFO.hours.weekdays}</p>
                        </div>
                        <div>
                            <p className="font-medium text-[var(--navy-primary)]">Saturday</p>
                            <p>{BUSINESS_INFO.hours.saturday}</p>
                        </div>
                        <div>
                            <p className="font-medium text-[var(--navy-primary)]">Sunday</p>
                            <p>{BUSINESS_INFO.hours.sunday}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactInfo;
