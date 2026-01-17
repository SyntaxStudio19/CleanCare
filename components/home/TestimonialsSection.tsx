"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

const TestimonialsSection: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const nextTestimonial = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, []);

    const prevTestimonial = useCallback(() => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    }, []);

    // Auto-advance testimonials
    useEffect(() => {
        const timer = setInterval(nextTestimonial, 5000);
        return () => clearInterval(timer);
    }, [nextTestimonial]);

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
        }),
    };

    return (
        <section className="py-20 lg:py-32 bg-white border-t border-[var(--gray-light)] overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 font-[var(--font-heading)] text-[var(--navy-primary)]">
                        What Our Customers Say
                    </h2>
                    <p className="text-lg text-[var(--gray-dark)] max-w-2xl mx-auto">
                        Join thousands of satisfied customers who trust CleanCare
                    </p>
                </motion.div>

                {/* Testimonial Carousel */}
                <div className="relative min-h-[400px] md:min-h-[350px]">
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 },
                            }}
                            className="w-full absolute"
                        >
                            <div className="bg-[var(--off-white)] rounded-3xl p-8 md:p-12 border-2 border-[var(--blue-accent)]">
                                {/* Quote Icon */}
                                <Quote className="w-12 h-12 text-[var(--blue-accent)] mb-6" />

                                {/* Testimonial Text */}
                                <p className="text-xl md:text-2xl leading-relaxed mb-8 text-[var(--gray-dark)]">
                                    "{TESTIMONIALS[currentIndex].text}"
                                </p>

                                {/* Customer Info */}
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 rounded-full bg-gradient-navy-blue flex items-center justify-center text-2xl font-bold text-white">
                                        {TESTIMONIALS[currentIndex].name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-[var(--navy-primary)]">{TESTIMONIALS[currentIndex].name}</h4>
                                        <p className="text-[var(--gray-medium)]">{TESTIMONIALS[currentIndex].location}</p>
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className="flex items-center space-x-1 mt-6">
                                    {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className="w-6 h-6 text-[var(--blue-accent)]"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-center space-x-4 mt-8">
                        <button
                            onClick={prevTestimonial}
                            className="w-12 h-12 rounded-full bg-[var(--off-white)] hover:bg-[var(--blue-accent)] hover:text-white flex items-center justify-center transition-colors border-2 border-[var(--blue-accent)] text-[var(--navy-primary)]"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        {/* Dots Indicator */}
                        <div className="flex space-x-2">
                            {TESTIMONIALS.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setDirection(index > currentIndex ? 1 : -1);
                                        setCurrentIndex(index);
                                    }}
                                    className={`h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                        ? "bg-[var(--navy-primary)] w-8"
                                        : "bg-[var(--gray-light)] hover:bg-[var(--gray-medium)] w-3"
                                        }`}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextTestimonial}
                            className="w-12 h-12 rounded-full bg-[var(--off-white)] hover:bg-[var(--blue-accent)] hover:text-white flex items-center justify-center transition-colors border-2 border-[var(--blue-accent)] text-[var(--navy-primary)]"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
