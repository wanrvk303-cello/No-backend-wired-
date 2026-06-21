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
];
