// CleanCare Business Information and Constants

export const BUSINESS_INFO = {
    name: "CleanCare",
    tagline: "White Glove Service",
    description: "Professional Dry-Cleaning & Laundry Allied Services",

    contact: {
        phones: {
            primary: "0906-777-5007",
            secondary: "0812-111-3337",
            primaryRaw: "09067775007",
            secondaryRaw: "08121113337",
        },
        email: "info@cleancare.ng",
        whatsapp: "09067775007",
    },

    locations: [
        {
            id: "gateway-plaza",
            name: "Gateway Plaza",
            address: "Central Bank, Balogum CDI Head Office, Plot 808 Zakariya Maimalari Way, 2nd Floor, Right Wing Suite G & H, Asokoro",
            city: "Abuja",
            state: "FCT",
            coordinates: {
                lat: 9.0643,
                lng: 7.4892,
            },
        },
        {
            id: "prince-princess",
            name: "Prince & Princess Estate",
            address: "First Gate, Drive 1, Plot C53, Shop C6-10, Gwarimpa",
            city: "Abuja",
            state: "FCT",
            coordinates: {
                lat: 9.1094,
                lng: 7.4114,
            },
        },
    ],

    hours: {
        weekdays: "9:00 AM - 7:00 PM",
        saturday: "9:00 AM - 6:00 PM",
        sunday: "Closed",
    },

    social: {
        facebook: "https://facebook.com/cleancare",
        twitter: "https://twitter.com/cleancare",
        instagram: "https://instagram.com/cleancare_drycleaning_laundry",
    },
};

export const SERVICES = [
    {
        id: "dry-cleaning",
        name: "Professional Dry-Cleaning",
        icon: "Shirt",
        description: "Expert dry-cleaning for all garment types with premium care",
        features: [
            "Suits & formal wear",
            "Delicate fabrics",
            "Stain treatment",
            "Quality guarantee",
        ],
        startingPrice: 1500,
        turnaround: "48 hours",
    },
    {
        id: "laundry",
        name: "Laundry Services",
        icon: "Sparkles",
        description: "Professional washing, drying, and folding services",
        features: [
            "Wash & fold",
            "Daily count service",
            "Bulk discounts",
            "Eco-friendly detergents",
        ],
        startingPrice: 800,
        turnaround: "24 hours",
    },
    {
        id: "express",
        name: "Express Service",
        icon: "Zap",
        description: "Same-day service for urgent cleaning needs",
        features: [
            "Same-day delivery",
            "Walk-in & teller",
            "Priority processing",
            "Premium quality",
        ],
        startingPrice: 2500,
        turnaround: "Same day",
    },
    {
        id: "pickup-delivery",
        name: "Pickup & Delivery",
        icon: "Truck",
        description: "Convenient doorstep pickup and delivery service",
        features: [
            "Free pickup",
            "Scheduled delivery",
            "Track your order",
            "Contactless service",
        ],
        startingPrice: 0,
        turnaround: "Flexible",
    },
    {
        id: "stain-removal",
        name: "Stain Removal",
        icon: "Droplet",
        description: "Specialized treatment for tough stains",
        features: [
            "Wine & food stains",
            "Oil & grease",
            "Ink & dye",
            "Expert techniques",
        ],
        startingPrice: 1000,
        turnaround: "48 hours",
    },
    {
        id: "specialty",
        name: "Specialty Cleaning",
        icon: "Star",
        description: "Expert care for special items and fabrics",
        features: [
            "Wedding dresses",
            "Curtains & drapes",
            "Sneakers & shoes",
            "Caps & ties",
        ],
        startingPrice: 3000,
        turnaround: "3-5 days",
    },
];

export const MEMBERSHIP_TIERS = [
    {
        id: "silver",
        name: "Silver",
        price: 15000,
        billingPeriod: "month",
        popular: false,
        features: [
            "10% discount on all services",
            "Priority customer support",
            "Free pickup & delivery",
            "Monthly service report",
            "Flexible scheduling",
        ],
        limits: {
            monthlyItems: 50,
        },
    },
    {
        id: "gold",
        name: "Gold",
        price: 25000,
        billingPeriod: "month",
        popular: true,
        features: [
            "20% discount on all services",
            "Dedicated account manager",
            "Free express service (2x/month)",
            "Free stain removal",
            "Priority processing",
            "Quarterly garment care tips",
            "Extended warranty",
        ],
        limits: {
            monthlyItems: 100,
        },
    },
    {
        id: "platinum",
        name: "Platinum",
        price: 40000,
        billingPeriod: "month",
        popular: false,
        features: [
            "30% discount on all services",
            "VIP concierge service",
            "Unlimited express service",
            "Free specialty cleaning (1x/month)",
            "Same-day service guarantee",
            "Personal fabric consultant",
            "Complimentary garment storage",
            "Exclusive member events",
        ],
        limits: {
            monthlyItems: "Unlimited",
        },
    },
];

export const TESTIMONIALS = [
    {
        id: 1,
        name: "Adebayo Johnson",
        location: "Asokoro, Abuja",
        rating: 5,
        text: "CleanCare has been a lifesaver! Their pickup service is so convenient, and my clothes always come back looking brand new. The attention to detail is impressive.",
        image: "/images/testimonials/customer-1.jpg",
    },
    {
        id: 2,
        name: "Chioma Okafor",
        location: "Gwarimpa, Abuja",
        rating: 5,
        text: "I've tried many dry cleaners in Abuja, but CleanCare stands out. They removed a stubborn wine stain from my favorite dress that I thought was ruined. Highly recommend!",
        image: "/images/testimonials/customer-2.jpg",
    },
    {
        id: 3,
        name: "Michael Adeyemi",
        location: "Maitama, Abuja",
        text: "The Gold membership is worth every naira. The express service has saved me multiple times before important meetings. Professional and reliable service.",
        rating: 5,
        image: "/images/testimonials/customer-3.jpg",
    },
    {
        id: 4,
        name: "Fatima Abubakar",
        location: "Wuse 2, Abuja",
        rating: 5,
        text: "CleanCare cleaned my wedding dress beautifully! They treated it with such care and it looked perfect. Thank you for making my special day even more memorable.",
        image: "/images/testimonials/customer-4.jpg",
    },
];

export const FAQ_ITEMS = [
    {
        question: "What are your operating hours?",
        answer: "We're open Monday to Friday from 9:00 AM to 7:00 PM, and Saturday from 9:00 AM to 6:00 PM. We're closed on Sundays.",
    },
    {
        question: "Do you offer pickup and delivery?",
        answer: "Yes! We offer free pickup and delivery services across Abuja. Simply schedule a pickup time through our booking form or WhatsApp, and we'll handle the rest.",
    },
    {
        question: "How long does the cleaning process take?",
        answer: "Standard dry-cleaning takes 48 hours, laundry services take 24 hours, and we offer same-day express service for urgent needs. Specialty items may take 3-5 days.",
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept cash, bank transfers, POS payments, and mobile money. Membership subscriptions can be paid monthly via bank transfer.",
    },
    {
        question: "Do you have a quality guarantee?",
        answer: "Absolutely! We stand behind our work. If you're not satisfied with our service, we'll re-clean your items free of charge.",
    },
    {
        question: "Can you remove all types of stains?",
        answer: "We specialize in stain removal and can handle most stains including wine, oil, ink, and food. While we can't guarantee 100% removal for all stains, our success rate is very high.",
    },
];

export const NAVIGATION_LINKS = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Membership", href: "/membership" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];
