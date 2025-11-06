import { type Route, type Aircraft } from './types';

export const AIRCRAFT_FLEET: Aircraft[] = [
    {
        name: 'Boeing 787-9',
        description: 'The Dreamliner offers exceptional passenger comfort, fuel efficiency, and range, making it the flagship of our long-haul fleet.',
        imageUrl: 'https://picsum.photos/seed/b787/800/600',
    },
    {
        name: 'Airbus A350-1000',
        description: 'A cutting-edge aircraft known for its spacious and quiet cabin, the A350 provides a serene environment for transcontinental journeys.',
        imageUrl: 'https://picsum.photos/seed/a350/800/600',
    },
    {
        name: 'Boeing 777-300ER',
        description: 'A powerful and reliable workhorse, the 777-300ER connects our major hubs with high capacity and proven performance.',
        imageUrl: 'https://picsum.photos/seed/b777/800/600',
    },
    {
        name: 'Airbus A321neo',
        description: 'Perfect for medium-haul routes, the A321neo sets the standard for single-aisle comfort and operational efficiency.',
        imageUrl: 'https://picsum.photos/seed/a321/800/600',
    },
    {
        name: 'Embraer E195-E2',
        description: 'The E195-E2 is a marvel of regional jet technology, offering a smooth and quiet ride on our short-haul connections.',
        imageUrl: 'https://picsum.photos/seed/e195/800/600',
    },
     {
        name: 'Airbus A220-300',
        description: 'With its bright cabin and wide seats, the A220 redefines the short-haul passenger experience with unmatched comfort.',
        imageUrl: 'https://picsum.photos/seed/a220/800/600',
    },
];

export const LONG_HAUL_ROUTES: Route[] = [
    { route: 'New York (JFK) - Seoul (ICN)', aircraft: 'Boeing 787-9' },
    { route: 'New York (JFK) - Doha (DOH)', aircraft: 'Airbus A350-1000' },
    { route: 'Doha (DOH) - Seoul (ICN)', aircraft: 'Boeing 777-300ER' },
    { route: 'Los Angeles (LAX) - Seoul (ICN)', aircraft: 'Boeing 787-9' },
    { route: 'London (LHR) - Doha (DOH)', aircraft: 'Airbus A350-1000' },
    { route: 'Paris (CDG) - New York (JFK)', aircraft: 'Boeing 777-300ER' },
];

export const MEDIUM_HAUL_ROUTES: Route[] = [
    { route: 'New York (JFK) - London (LHR)', aircraft: 'Boeing 787-9' },
    { route: 'Doha (DOH) - Frankfurt (FRA)', aircraft: 'Airbus A321neo' },
    { route: 'Seoul (ICN) - Singapore (SIN)', aircraft: 'Airbus A321neo' },
    { route: 'New York (JFK) - Dublin (DUB)', aircraft: 'Boeing 787-9' },
    { route: 'Doha (DOH) - Cairo (CAI)', aircraft: 'Airbus A321neo' },
];

export const SHORT_HAUL_ROUTES: Route[] = [
    { route: 'Seoul (ICN) - Tokyo (HND)', aircraft: 'Airbus A220-300' },
    { route: 'Doha (DOH) - Dubai (DXB)', aircraft: 'Embraer E195-E2' },
    { route: 'New York (JFK) - Boston (BOS)', aircraft: 'Embraer E195-E2' },
    { route: 'Seoul (ICN) - Osaka (KIX)', aircraft: 'Airbus A220-300' },
    { route: 'Doha (DOH) - Riyadh (RUH)', aircraft: 'Embraer E195-E2' },
];

export const AIRPORTS = [
    { code: 'JFK', name: 'New York - John F. Kennedy International' },
    { code: 'DOH', name: 'Doha - Hamad International' },
    { code: 'ICN', name: 'Seoul - Incheon International' },
    { code: 'LAX', name: 'Los Angeles - International' },
    { code: 'LHR', name: 'London - Heathrow' },
    { code: 'CDG', name: 'Paris - Charles de Gaulle' },
    { code: 'FRA', name: 'Frankfurt - Airport' },
    { code: 'SIN', name: 'Singapore - Changi Airport' },
    { code: 'DUB', name: 'Dublin - Airport' },
    { code: 'CAI', name: 'Cairo - International' },
    { code: 'HND', name: 'Tokyo - Haneda Airport' },
    { code: 'DXB', name: 'Dubai - International' },
    { code: 'BOS', name: 'Boston - Logan International' },
    { code: 'KIX', name: 'Osaka - Kansai International' },
    { code: 'RUH', name: 'Riyadh - King Khalid International' },
];
