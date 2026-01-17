"use client";

import React from "react";
import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import BookingForm from "@/components/contact/BookingForm";
import LocationsSection from "@/components/contact/LocationsSection";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white">
            <ContactHero />
            <ContactInfo />
            <BookingForm />
            <LocationsSection />
        </main>
    );
}
