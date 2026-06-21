export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface Airline {
  code: string;
  name: string;
  logo: string;
}

export const airports: Airport[] = [
  { code: "JFK", name: "John F. Kennedy International", city: "New York", country: "USA" },
  { code: "LAX", name: "Los Angeles International", city: "Los Angeles", country: "USA" },
  { code: "LHR", name: "Heathrow", city: "London", country: "UK" },
  { code: "CDG", name: "Charles de Gaulle", city: "Paris", country: "France" },
  { code: "NRT", name: "Narita International", city: "Tokyo", country: "Japan" },
  { code: "DXB", name: "Dubai International", city: "Dubai", country: "UAE" },
  { code: "SIN", name: "Changi", city: "Singapore", country: "Singapore" },
  { code: "HKG", name: "Hong Kong International", city: "Hong Kong", country: "China" },
  { code: "FRA", name: "Frankfurt Airport", city: "Frankfurt", country: "Germany" },
  { code: "AMS", name: "Amsterdam Schiphol", city: "Amsterdam", country: "Netherlands" },
  { code: "SFO", name: "San Francisco International", city: "San Francisco", country: "USA" },
  { code: "ORD", name: "O'Hare International", city: "Chicago", country: "USA" },
  { code: "MIA", name: "Miami International", city: "Miami", country: "USA" },
  { code: "ATL", name: "Hartsfield-Jackson Atlanta", city: "Atlanta", country: "USA" },
  { code: "BCN", name: "Barcelona–El Prat", city: "Barcelona", country: "Spain" },
  { code: "IST", name: "Istanbul Airport", city: "Istanbul", country: "Turkey" },
  { code: "ICN", name: "Incheon International", city: "Seoul", country: "South Korea" },
  { code: "BKK", name: "Suvarnabhumi", city: "Bangkok", country: "Thailand" },
  { code: "MEX", name: "Mexico City International", city: "Mexico City", country: "Mexico" },
  { code: "FCO", name: "Fiumicino", city: "Rome", country: "Italy" },
  { code: "SYD", name: "Kingsford Smith", city: "Sydney", country: "Australia" },
  { code: "YYZ", name: "Toronto Pearson", city: "Toronto", country: "Canada" },
  { code: "ZRH", name: "Zurich Airport", city: "Zurich", country: "Switzerland" },
  { code: "VIE", name: "Vienna International", city: "Vienna", country: "Austria" },
  { code: "MUC", name: "Munich Airport", city: "Munich", country: "Germany" },
];

export const airlines: Airline[] = [
  { code: "AA", name: "American Airlines", logo: "/airlines/aa.svg" },
  { code: "UA", name: "United Airlines", logo: "/airlines/ua.svg" },
  { code: "DL", name: "Delta Air Lines", logo: "/airlines/dl.svg" },
  { code: "BA", name: "British Airways", logo: "/airlines/ba.svg" },
  { code: "AF", name: "Air France", logo: "/airlines/af.svg" },
  { code: "LH", name: "Lufthansa", logo: "/airlines/lh.svg" },
  { code: "EK", name: "Emirates", logo: "/airlines/ek.svg" },
  { code: "SQ", name: "Singapore Airlines", logo: "/airlines/sq.svg" },
  { code: "QF", name: "Qantas", logo: "/airlines/qf.svg" },
  { code: "NH", name: "ANA", logo: "/airlines/nh.svg" },
  { code: "JL", name: "Japan Airlines", logo: "/airlines/jl.svg" },
  { code: "CX", name: "Cathay Pacific", logo: "/airlines/cx.svg" },
  { code: "TK", name: "Turkish Airlines", logo: "/airlines/tk.svg" },
  { code: "KL", name: "KLM", logo: "/airlines/kl.svg" },
  { code: "IB", name: "Iberia", logo: "/airlines/ib.svg" },
];

export const cabinClasses = [
  { value: "economy", label: "Economy" },
  { value: "premium_economy", label: "Premium Economy" },
  { value: "business", label: "Business" },
  { value: "first", label: "First Class" },
] as const;

export const tripTypes = [
  { value: "one_way", label: "One Way" },
  { value: "round_trip", label: "Round Trip" },
  { value: "multi_city", label: "Multi-City" },
] as const;

export const trendingDestinations = [
  {
    city: "Paris",
    country: "France",
    description: "The City of Light awaits with timeless romance and art.",
    price: 499,
    image: "/destinations/paris.jpg",
    tags: ["TOP RATED", "NON-STOP"],
  },
  {
    city: "Tokyo",
    country: "Japan",
    description: "A mesmerizing fusion of ancient tradition and neon future.",
    price: 820,
    image: "/destinations/tokyo.jpg",
    tags: ["CULTURAL HUB", "ECO-FRIENDLY"],
  },
  {
    city: "New York",
    country: "USA",
    description: "Iconic skylines and a pulse that never stops beating.",
    price: 350,
    image: "/destinations/newyork.jpg",
    tags: ["FASTEST", "BUSINESS"],
  },
  {
    city: "London",
    country: "UK",
    description: "Historic landmarks meet cutting-edge culture.",
    price: 420,
    image: "/destinations/london.jpg",
    tags: ["POPULAR", "DIRECT"],
  },
  {
    city: "Dubai",
    country: "UAE",
    description: "Luxury and innovation in the heart of the desert.",
    price: 680,
    image: "/destinations/dubai.jpg",
    tags: ["LUXURY", "NON-STOP"],
  },
  {
    city: "Singapore",
    country: "Singapore",
    description: "A garden city with world-class dining and nightlife.",
    price: 750,
    image: "/destinations/singapore.jpg",
    tags: ["FOODIE", "CLEAN"],
  },
];

export const popularRoutes = [
  { from: "JFK", to: "LHR", label: "New York → London" },
  { from: "LAX", to: "NRT", label: "Los Angeles → Tokyo" },
  { from: "SFO", to: "SIN", label: "San Francisco → Singapore" },
  { from: "ORD", to: "CDG", label: "Chicago → Paris" },
  { from: "MIA", to: "BCN", label: "Miami → Barcelona" },
];

export const fareTypes = [
  {
    id: "basic",
    name: "Basic Economy",
    description: "No changes, no cancellations",
    features: ["Carry-on bag", "Personal item", "No seat selection"],
  },
  {
    id: "main",
    name: "Main Economy",
    description: "Changes allowed with fee",
    features: ["Carry-on bag", "Personal item", "Seat selection", "Changes allowed"],
  },
  {
    id: "flex",
    name: "Flexible Economy",
    description: "Free changes and cancellations",
    features: ["Carry-on bag", "Personal item", "Seat selection", "Free changes", "Free cancellation"],
  },
];

export const seatClasses = [
  { value: "economy", label: "Economy", color: "bg-secondary-100 text-secondary-700" },
  { value: "premium", label: "Premium Economy", color: "bg-primary-100 text-primary-700" },
  { value: "business", label: "Business", color: "bg-amber-100 text-amber-700" },
  { value: "first", label: "First Class", color: "bg-green-100 text-green-700" },
];

export const ancillaryServices = [
  { id: "extra_baggage", name: "Extra Baggage", price: 4500, icon: "luggage" },
  { id: "priority_boarding", name: "Priority Boarding", price: 2500, icon: "zap" },
  { id: "meal_upgrade", name: "Meal Upgrade", price: 1500, icon: "utensils" },
  { id: "seat_upgrade", name: "Seat Upgrade", price: 7500, icon: "armchair" },
  { id: "travel_insurance", name: "Travel Insurance", price: 3000, icon: "shield" },
  { id: "lounge_access", name: "Lounge Access", price: 5000, icon: "sofa" },
];

export const faqData = [
  {
    question: "How do I book a flight?",
    answer: "Simply search for your desired route and dates, select a flight, fill in passenger details, and complete payment. You'll receive a confirmation email instantly.",
  },
  {
    question: "Can I change or cancel my booking?",
    answer: "It depends on your fare type. Flexible fares allow free changes and cancellations. Other fares may have fees. Check your booking details for specific policies.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit and debit cards (Visa, Mastercard, American Express) through our secure payment partner Stripe.",
  },
  {
    question: "Do I need to print my ticket?",
    answer: "No, e-tickets are sent to your email and accessible in your dashboard. You can show the e-ticket on your phone at check-in.",
  },
  {
    question: "How early should I arrive at the airport?",
    answer: "For domestic flights, arrive 2 hours before departure. For international flights, arrive 3 hours before departure to allow time for check-in and security.",
  },
  {
    question: "What is your baggage policy?",
    answer: "Baggage allowances vary by airline and fare type. Check your booking confirmation for specific details about included baggage.",
  },
];
