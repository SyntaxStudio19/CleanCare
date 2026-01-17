"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import Button from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SERVICES } from "@/lib/constants";

interface FormData {
    name: string;
    email: string;
    phone: string;
    service: string;
    date: string;
    time: string;
    message: string;
}

const BookingForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus("idle");

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // For demo purposes, always succeed
        setSubmitStatus("success");
        setIsSubmitting(false);

        // Reset form after success
        setTimeout(() => {
            setFormData({
                name: "",
                email: "",
                phone: "",
                service: "",
                date: "",
                time: "",
                message: "",
            });
            setSubmitStatus("idle");
        }, 3000);
    };

    return (
        <section className="py-20 bg-[var(--off-white)]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Section Header */}
                    <div className="text-center mb-10">
                        <h2 className="text-3xl sm:text-4xl font-bold text-[var(--navy-primary)] mb-4 font-[var(--font-heading)]">
                            Book a Service
                        </h2>
                        <p className="text-[var(--gray-dark)]">
                            Fill out the form below and we'll get back to you shortly
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border-2 border-[var(--gray-light)] shadow-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            {/* Name */}
                            <Input
                                label="Full Name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="John Doe"
                            />

                            {/* Email */}
                            <Input
                                label="Email Address"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="john@example.com"
                            />

                            {/* Phone */}
                            <Input
                                label="Phone Number"
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                placeholder="0906-777-5007"
                            />

                            {/* Service */}
                            <div>
                                <label className="block text-sm font-medium text-[var(--navy-primary)] mb-2">
                                    Service Type
                                </label>
                                <select
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border-2 border-[var(--gray-light)] focus:border-[var(--blue-accent)] focus:ring-2 focus:ring-[var(--blue-accent)]/20 transition-colors text-[var(--navy-primary)]"
                                >
                                    <option value="">Select a service</option>
                                    {SERVICES.map((service) => (
                                        <option key={service.id} value={service.id}>
                                            {service.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Date */}
                            <Input
                                label="Preferred Date"
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />

                            {/* Time */}
                            <Input
                                label="Preferred Time"
                                type="time"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Message */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-[var(--navy-primary)] mb-2">
                                Special Instructions (Optional)
                            </label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows={4}
                                placeholder="Any special requests or instructions..."
                                className="w-full px-4 py-3 rounded-lg border-2 border-[var(--gray-light)] focus:border-[var(--blue-accent)] focus:ring-2 focus:ring-[var(--blue-accent)]/20 transition-colors text-[var(--navy-primary)] resize-none"
                            />
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            className="w-full"
                            isLoading={isSubmitting}
                        >
                            <Send className="w-5 h-5 mr-2" />
                            {isSubmitting ? "Submitting..." : "Submit Booking Request"}
                        </Button>

                        {/* Success Message */}
                        {submitStatus === "success" && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-4 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 text-center"
                            >
                                ✓ Booking request submitted successfully! We'll contact you soon.
                            </motion.div>
                        )}
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default BookingForm;
