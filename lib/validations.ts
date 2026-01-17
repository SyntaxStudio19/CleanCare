import { z } from "zod";

// Phone number validation for Nigerian numbers
const phoneRegex = /^0[789][01]\d{8}$/;

// Booking Form Validation
export const bookingFormSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(100),
    email: z.string().email("Invalid email address"),
    phone: z.string().regex(phoneRegex, "Invalid Nigerian phone number (e.g., 09067775007)"),
    serviceType: z.string().min(1, "Please select a service"),
    location: z.string().min(1, "Please select a location"),
    pickupDate: z.string().min(1, "Please select a pickup date"),
    pickupTime: z.string().min(1, "Please select a pickup time"),
    specialInstructions: z.string().max(500).optional(),
});

export type BookingFormData = z.infer<typeof bookingFormSchema>;

// Contact Form Validation
export const contactFormSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(100),
    email: z.string().email("Invalid email address"),
    phone: z.string().regex(phoneRegex, "Invalid Nigerian phone number"),
    subject: z.string().min(5, "Subject must be at least 5 characters").max(200),
    message: z.string().min(10, "Message must be at least 10 characters").max(1000),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// Newsletter Signup Validation
export const newsletterSchema = z.object({
    email: z.string().email("Invalid email address"),
});

export type NewsletterFormData = z.infer<typeof newsletterSchema>;

// Membership Signup Validation
export const membershipSignupSchema = z.object({
    // Step 1: Personal Information
    firstName: z.string().min(2, "First name must be at least 2 characters").max(50),
    lastName: z.string().min(2, "Last name must be at least 2 characters").max(50),
    email: z.string().email("Invalid email address"),
    phone: z.string().regex(phoneRegex, "Invalid Nigerian phone number"),
    address: z.string().min(10, "Please provide a complete address").max(200),

    // Step 2: Plan Selection
    tier: z.enum(["silver", "gold", "platinum"] as const),
    billingPeriod: z.enum(["monthly", "annual"] as const),

    // Step 3: Payment Details
    paymentMethod: z.enum(["card", "transfer", "cash"] as const),
    agreedToTerms: z.boolean().refine((val) => val === true, {
        message: "You must agree to the terms and conditions",
    }),
});

export type MembershipSignupData = z.infer<typeof membershipSignupSchema>;

// Step 1 of Membership Signup
export const membershipStep1Schema = membershipSignupSchema.pick({
    firstName: true,
    lastName: true,
    email: true,
    phone: true,
    address: true,
});

// Step 2 of Membership Signup
export const membershipStep2Schema = membershipSignupSchema.pick({
    tier: true,
    billingPeriod: true,
});

// Step 3 of Membership Signup
export const membershipStep3Schema = membershipSignupSchema.pick({
    paymentMethod: true,
    agreedToTerms: true,
});
