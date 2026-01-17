// TypeScript Type Definitions for CleanCare

export interface Location {
    id: string;
    name: string;
    address: string;
    city: string;
    state: string;
    coordinates: {
        lat: number;
        lng: number;
    };
}

export interface Service {
    id: string;
    name: string;
    icon: string;
    description: string;
    features: string[];
    startingPrice: number;
    turnaround: string;
}

export interface MembershipTier {
    id: string;
    name: string;
    price: number;
    billingPeriod: string;
    popular: boolean;
    features: string[];
    limits: {
        monthlyItems: number | string;
    };
}

export interface Testimonial {
    id: number;
    name: string;
    location: string;
    rating: number;
    text: string;
    image: string;
}

export interface TeamMember {
    id: number;
    name: string;
    role: string;
    bio: string;
    image: string;
    social?: {
        linkedin?: string;
        twitter?: string;
    };
}

export interface FAQItem {
    question: string;
    answer: string;
}

export interface NavigationLink {
    name: string;
    href: string;
}

export interface BookingFormData {
    name: string;
    email: string;
    phone: string;
    serviceType: string;
    location: string;
    pickupDate: string;
    pickupTime: string;
    specialInstructions?: string;
}

export interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

export interface NewsletterFormData {
    email: string;
}

export interface MembershipSignupData {
    // Step 1: Personal Information
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;

    // Step 2: Plan Selection
    tier: string;
    billingPeriod: "monthly" | "annual";

    // Step 3: Payment Details
    paymentMethod: "card" | "transfer" | "cash";
    agreedToTerms: boolean;
}

export interface PricingCalculatorData {
    serviceType: string;
    quantity: number;
    expressService: boolean;
    pickupDelivery: boolean;
    estimatedPrice: number;
    turnaroundTime: string;
}
