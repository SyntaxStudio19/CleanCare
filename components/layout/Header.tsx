"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAVIGATION_LINKS, BUSINESS_INFO } from "@/lib/constants";
import Button from "@/components/ui/Button";
import BookingModal from "@/components/contact/BookingModal";

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }

        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMobileMenuOpen]);

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="fixed top-0 left-0 right-0 z-40 bg-[var(--navy-primary)] shadow-lg"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center space-x-3 group">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="relative w-12 h-12"
                            >
                                <Image
                                    src="/logo.png"
                                    alt="CleanCare Logo"
                                    width={48}
                                    height={48}
                                    className="object-contain"
                                />
                            </motion.div>
                            <div>
                                <h1
                                    className="text-2xl font-bold"
                                    style={{ color: '#FFFFFF' }}
                                >
                                    CleanCare
                                </h1>
                                <p className="text-xs text-white font-medium">
                                    Laundry Services
                                </p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center space-x-8">
                            {NAVIGATION_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-white hover:text-[var(--blue-accent)] transition-colors duration-200 font-medium"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        {/* Desktop CTA */}
                        <div className="hidden lg:flex items-center space-x-4">
                            <a
                                href={`tel:${BUSINESS_INFO.contact.phones.primaryRaw}`}
                                className="flex items-center space-x-2 text-white hover:text-[var(--blue-accent)] transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                                <span className="text-sm font-medium">
                                    {BUSINESS_INFO.contact.phones.primary}
                                </span>
                            </a>
                            <Button variant="white" size="sm" onClick={() => setIsBookingModalOpen(true)}>
                                Book Now
                            </Button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />

                        {/* Menu Panel */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white z-40 lg:hidden overflow-y-auto"
                        >
                            <div className="p-6">
                                {/* Close Button */}
                                <div className="flex justify-end mb-8">
                                    <button
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-2 rounded-lg hover:bg-[var(--off-white)] transition-colors"
                                        aria-label="Close menu"
                                    >
                                        <X className="w-6 h-6 text-[var(--navy-primary)]" />
                                    </button>
                                </div>

                                {/* Logo */}
                                <div className="mb-8">
                                    <Link
                                        href="/"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center space-x-2"
                                    >
                                        <div className="relative w-12 h-12">
                                            <Image
                                                src="/logo.png"
                                                alt="CleanCare Logo"
                                                width={48}
                                                height={48}
                                                className="object-contain"
                                            />
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-bold text-[var(--navy-primary)]">
                                                CleanCare
                                            </h2>
                                            <p className="text-xs text-[var(--navy-primary)] font-medium">
                                                Laundry Services
                                            </p>
                                        </div>
                                    </Link>
                                </div>

                                {/* Navigation Links */}
                                <nav className="space-y-1 mb-8">
                                    {NAVIGATION_LINKS.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block px-4 py-3 rounded-lg text-[var(--navy-primary)] hover:bg-[var(--off-white)] transition-colors font-medium"
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                </nav>

                                {/* Contact Info */}
                                <div className="space-y-4 mb-8">
                                    <a
                                        href={`tel:${BUSINESS_INFO.contact.phones.primaryRaw}`}
                                        className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-[var(--off-white)] hover:bg-[var(--gray-light)] transition-colors"
                                    >
                                        <Phone className="w-5 h-5 text-[var(--blue-accent)]" />
                                        <div>
                                            <p className="text-xs text-[var(--gray-medium)]">Call us</p>
                                            <p className="font-medium text-[var(--navy-primary)]">
                                                {BUSINESS_INFO.contact.phones.primary}
                                            </p>
                                        </div>
                                    </a>
                                </div>

                                {/* CTA Button */}
                                <Button variant="white" size="lg" className="w-full" onClick={() => {
                                    setIsBookingModalOpen(true);
                                    setIsMobileMenuOpen(false);
                                }}>
                                    Book Service Now
                                </Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Booking Modal */}
            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
            />
        </>
    );
};

export default Header;
