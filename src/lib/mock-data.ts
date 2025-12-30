export interface Home {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: string; // e.g., "$500/week"
    location: string; // e.g., "Sydney, NSW"
    coordinates: { lat: number; lng: number };
    images: string[];
    features: string[];
    isFeatured: boolean;
    contactEmail: string;
}

export interface Location {
    name: string;
    slug: string; // e.g., "sydney"
    description: string;
    image: string;
    center: { lat: number; lng: number };
}

export interface NewsArticle {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    publishedAt: string;
    image: string;
    author: string;
}

export const MOCK_LOCATIONS: Location[] = [
    {
        name: "Sydney",
        slug: "sydney",
        description: "Discover accessible homes in the heart of Sydney.",
        image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=1000",
        center: { lat: -33.8688, lng: 151.2093 }
    },
    {
        name: "Melbourne",
        slug: "melbourne",
        description: "Vibrant living options in cultural Melbourne.",
        image: "https://images.unsplash.com/photo-1514395462725-fb456621614d?auto=format&fit=crop&q=80&w=1000",
        center: { lat: -37.8136, lng: 144.9631 }
    },
    {
        name: "Brisbane",
        slug: "brisbane",
        description: "Sunny and spacious homes in Brisbane.",
        image: "https://images.unsplash.com/photo-1566761175791-236b361427a1?auto=format&fit=crop&q=80&w=1000",
        center: { lat: -27.4698, lng: 153.0251 }
    }
];

export const MOCK_HOMES: Home[] = [
    {
        id: "1",
        name: "Sunny Garden Villa",
        slug: "sunny-garden-villa",
        description: "A beautiful accessible villa with a large garden and modern amenities.",
        price: "$450/week",
        location: "Sydney, NSW",
        coordinates: { lat: -33.87, lng: 151.21 },
        images: [
            "https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1000"
        ],
        features: ["Wheelchair Accessible", "24/7 Support", "Garden", "Close to Transport"],
        isFeatured: true,
        contactEmail: "contact@sunnygarden.com"
    },
    {
        id: "2",
        name: "City View Apartment",
        slug: "city-view-apartment",
        description: "Modern apartment with stunning city views and full accessibility features.",
        price: "$600/week",
        location: "Melbourne, VIC",
        coordinates: { lat: -37.81, lng: 144.96 },
        images: [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000"
        ],
        features: ["Elevator", "Smart Home", "Concierge", "Gym"],
        isFeatured: true,
        contactEmail: "info@cityview.com"
    },
    {
        id: "3",
        name: "Riverside Retreat",
        slug: "riverside-retreat",
        description: "Peaceful living by the river, perfect for relaxation.",
        price: "$520/week",
        location: "Brisbane, QLD",
        coordinates: { lat: -27.47, lng: 153.02 },
        images: [
            "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1576941089067-2de3c901e126?auto=format&fit=crop&q=80&w=1000"
        ],
        features: ["Riverside View", "Pet Friendly", "Parking", "Community Center"],
        isFeatured: false,
        contactEmail: "hello@riverside.com"
    }
];

export const MOCK_NEWS: NewsArticle[] = [
    {
        id: "1",
        title: "New NDIS Housing Rules Explained",
        slug: "new-ndis-housing-rules-explained",
        excerpt: "Understanding the latest changes to NDIS housing support and what it means for you.",
        content: "Full article content goes here...",
        publishedAt: "2024-03-15",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000",
        author: "Jane Doe"
    },
    {
        id: "2",
        title: "Accessibility Trends in 2024",
        slug: "accessibility-trends-in-2024",
        excerpt: "Top design trends that are making homes more accessible and stylish.",
        content: "Full article content goes here...",
        publishedAt: "2024-03-10",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1000",
        author: "John Smith"
    }
];
