export interface Aircraft {
    name: string;
    description: string;
    imageUrl: string;
}

export interface Route {
    route: string;
    aircraft: string;
}

export type View = 'home' | 'book' | 'fleet' | 'routes' | 'contact' | 'wifi';

export interface Seat {
    id: string;
    number: string;
    isAvailable: boolean;
    class: 'first' | 'business' | 'economy';
}

type SeatRow = {
    type: 'seats';
    seats: Seat[];
}

type DividerRow = {
    type: 'divider';
    seats?: undefined;
}

type ExitRow = {
    type: 'exit';
    seats?: undefined;
}

export type LayoutRow = SeatRow | DividerRow | ExitRow;

export interface SeatLayout {
    [aircraftName: string]: {
        rows: LayoutRow[];
    };
}

export interface Flight {
    departureAirport: string;
    arrivalAirport: string;
    departureTime: string;
    aircraft: string;
    route: string;
}

export interface PassengerDetails {
    name: string;
    email: string;
}

export interface BookingDetails extends PassengerDetails {
    flight: Flight;
    seat: Seat;
    date: string;
}
