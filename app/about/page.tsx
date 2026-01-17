"use client";

import React from "react";
import AboutHero from "@/components/about/AboutHero";
import BrandStory from "@/components/about/BrandStory";
import CompanyValues from "@/components/about/CompanyValues";
import WhyChooseSection from "@/components/about/WhyChooseSection";
import CTASection from "@/components/home/CTASection";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <AboutHero />
            <BrandStory />
            <CompanyValues />
            <WhyChooseSection />
            <CTASection />
        </main>
    );
}
