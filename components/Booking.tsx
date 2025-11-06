import React, { useState, useMemo } from 'react';
import { type Flight, type Seat, type PassengerDetails, type BookingDetails } from '../types';
import { AIRPORTS, LONG_HAUL_ROUTES, MEDIUM_HAUL_ROUTES, SHORT_HAUL_ROUTES } from '../constants';
import SeatMap from './SeatMap';
import { generateTicketPdf } from '../utils/ticketGenerator';
import { generateWalletPass } from '../utils/walletPassGenerator';
import { AppleWalletIcon } from './icons/AppleWalletIcon';
import { GoogleWalletIcon } from './icons/GoogleWalletIcon';

type BookingStep = 'selection' | 'seating' | 'details' | 'confirmation';

const Booking: React.FC = () => {
    const [step, setStep] = useState<BookingStep>('selection');

    // Form state
    const [departureAirport, setDepartureAirport] = useState<string>('JFK');
    const [arrivalAirport, setArrivalAirport] = useState<string>('LHR');
    const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
    
    // Search results and selections
    const [foundFlights, setFoundFlights] = useState<Flight[]>([]);
    const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
    const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
    const [passengerDetails, setPassengerDetails] = useState<PassengerDetails>({ name: '', email: '' });
    
    // Final booking
    const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);

    const allRoutes = useMemo(() => [...LONG_HAUL_ROUTES, ...MEDIUM_HAUL_ROUTES, ...SHORT_HAUL_ROUTES], []);

    const handleFindFlights = (e: React.FormEvent) => {
        e.preventDefault();
        
        const matchingRoutes = allRoutes.filter(r => 
            r.route.includes(`(${departureAirport})`) && r.route.includes(`(${arrivalAirport})`)
        );

        const flights: Flight[] = matchingRoutes.map(route => ({
            departureAirport,
            arrivalAirport,
            departureTime: '14:30', // Mock time
            aircraft: route.aircraft,
            route: route.route
        }));
        
        setFoundFlights(flights);
    };

    const handleSelectFlight = (flight: Flight) => {
        setSelectedFlight(flight);
        setStep('seating');
    };

    const handleSeatSelected = (seat: Seat) => {
        setSelectedSeat(seat);
        setStep('details');
    };

    const handleDetailsSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedFlight && selectedSeat) {
            const finalDetails: BookingDetails = {
                ...passengerDetails,
                flight: selectedFlight,
                seat: selectedSeat,
                date: date
            };
            setBookingDetails(finalDetails);
            setStep('confirmation');
        }
    };
    
    const handleNewBooking = () => {
        setStep('selection');
        setFoundFlights([]);
        setSelectedFlight(null);
        setSelectedSeat(null);
        setPassengerDetails({ name: '', email: '' });
        setBookingDetails(null);
    };

    const renderSelectionStep = () => (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-2">Book Your Flight</h2>
            <p className="text-center text-slate-300 mb-8">Find the perfect journey with Wave Airlines.</p>
            <form onSubmit={handleFindFlights} className="bg-slate-800 p-8 rounded-lg border border-slate-700 grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                <div className="md:col-span-1">
                    <label htmlFor="departure" className="block text-sm font-medium text-slate-300 mb-1">From</label>
                    <select id="departure" value={departureAirport} onChange={e => setDepartureAirport(e.target.value)} className="w-full bg-slate-700 border-slate-600 rounded-md p-3 text-white focus:ring-amber-500 focus:border-amber-500">
                        {AIRPORTS.map(a => <option key={a.code} value={a.code}>{a.name}</option>)}
                    </select>
                </div>
                <div className="md:col-span-1">
                    <label htmlFor="arrival" className="block text-sm font-medium text-slate-300 mb-1">To</label>
                    <select id="arrival" value={arrivalAirport} onChange={e => setArrivalAirport(e.target.value)} className="w-full bg-slate-700 border-slate-600 rounded-md p-3 text-white focus:ring-amber-500 focus:border-amber-500">
                        {AIRPORTS.map(a => <option key={a.code} value={a.code}>{a.name}</option>)}
                    </select>
                </div>
                <div className="md:col-span-1">
                    <label htmlFor="date" className="block text-sm font-medium text-slate-300 mb-1">Date</label>
                    <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-slate-700 border-slate-600 rounded-md p-3 text-white focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div className="md:col-span-3 text-center">
                    <button type="submit" className="w-full md:w-auto bg-amber-500 text-slate-950 font-bold py-3 px-12 rounded-full text-lg hover:bg-amber-400 transition-all duration-300">
                        Find Flights
                    </button>
                </div>
            </form>
            
            <div className="mt-12">
                {foundFlights.length > 0 ? (
                    <div>
                        <h3 className="text-2xl font-bold text-center mb-6">Available Flights</h3>
                        <div className="space-y-4">
                            {foundFlights.map((flight, index) => (
                                <div key={index} className="bg-slate-800 p-6 rounded-lg border border-slate-700 flex flex-col md:flex-row justify-between items-center">
                                    <div>
                                        <p className="text-xl font-bold">{flight.route}</p>
                                        <p className="text-slate-400">Departs: {flight.departureTime} | Aircraft: <span className="font-mono text-amber-400">{flight.aircraft}</span></p>
                                    </div>
                                    <button onClick={() => handleSelectFlight(flight)} className="mt-4 md:mt-0 bg-amber-600 text-white font-bold py-2 px-6 rounded-full text-sm hover:bg-amber-500 transition-all duration-300">
                                        Select Flight
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="text-center text-slate-400 mt-8">
                        <p>Please select your route and date to find flights.</p>
                    </div>
                )}
            </div>
        </div>
    );

    const renderSeatingStep = () => (
        <div>
             <h2 className="text-3xl font-bold text-center mb-8">Select Your Seat</h2>
             <p className="text-center text-slate-300 mb-4">You are booking a seat on the <span className="font-bold gold-text">{selectedFlight?.aircraft}</span></p>
            {selectedFlight && <SeatMap aircraft={selectedFlight.aircraft} onSeatSelect={handleSeatSelected} />}
        </div>
    );
    
    const renderDetailsStep = () => (
         <div className="max-w-lg mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Passenger Details</h2>
            <form onSubmit={handleDetailsSubmit} className="bg-slate-800 p-8 rounded-lg border border-slate-700 space-y-6">
                <div>
                    <p className="text-slate-300"><span className="font-bold">Flight:</span> {selectedFlight?.route}</p>
                    <p className="text-slate-300"><span className="font-bold">Date:</span> {date}</p>
                    <p className="text-slate-300"><span className="font-bold">Seat:</span> {selectedSeat?.number}</p>
                </div>
                 <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
                    <input type="text" id="name" required value={passengerDetails.name} onChange={e => setPassengerDetails({...passengerDetails, name: e.target.value})} className="w-full bg-slate-700 border-slate-600 rounded-md p-3 text-white focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
                    <input type="email" id="email" required value={passengerDetails.email} onChange={e => setPassengerDetails({...passengerDetails, email: e.target.value})} className="w-full bg-slate-700 border-slate-600 rounded-md p-3 text-white focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div className="text-center pt-4">
                    <button type="submit" className="w-full md:w-auto bg-amber-500 text-slate-950 font-bold py-3 px-12 rounded-full text-lg hover:bg-amber-400 transition-all duration-300">
                       Confirm Booking
                    </button>
                </div>
            </form>
         </div>
    );
    
    const renderConfirmationStep = () => {
        if (!bookingDetails) return null;
        
        const ticketData = {
            flight: bookingDetails.flight,
            seat: bookingDetails.seat,
            passenger: { name: bookingDetails.name, email: bookingDetails.email },
            date: bookingDetails.date
        };

        return (
            <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-3xl font-bold gold-text mb-4">Booking Confirmed!</h2>
                <p className="text-lg text-slate-200 mb-8">An email with your itinerary has been sent to {bookingDetails.email}.</p>
                
                <div className="bg-slate-800 p-8 rounded-lg border border-slate-700 text-left space-y-2 mb-8">
                    <p><strong className="text-slate-400 w-24 inline-block">Passenger:</strong> {bookingDetails.name}</p>
                    <p><strong className="text-slate-400 w-24 inline-block">Route:</strong> {bookingDetails.flight.route}</p>
                    <p><strong className="text-slate-400 w-24 inline-block">Date:</strong> {bookingDetails.date}</p>
                    <p><strong className="text-slate-400 w-24 inline-block">Seat:</strong> {bookingDetails.seat.number} ({bookingDetails.seat.class})</p>
                    <p><strong className="text-slate-400 w-24 inline-block">Aircraft:</strong> {bookingDetails.flight.aircraft}</p>
                </div>

                <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
                    <button onClick={() => generateTicketPdf(ticketData)} className="bg-slate-700 text-white font-bold py-3 px-6 rounded-full hover:bg-slate-600 transition-all duration-300">
                        Download PDF Ticket
                    </button>
                    <button onClick={() => generateWalletPass(ticketData)} className="flex items-center justify-center gap-2 bg-black text-white font-bold py-3 px-6 rounded-full hover:bg-gray-800 transition-all duration-300">
                       <AppleWalletIcon className="h-5 w-5" /> Add to Apple Wallet
                    </button>
                    <button onClick={() => generateWalletPass(ticketData)} className="flex items-center justify-center gap-2 bg-white text-black font-bold py-3 px-6 rounded-full hover:bg-gray-200 transition-all duration-300">
                       <GoogleWalletIcon className="h-5 w-5" /> Add to Google Wallet
                    </button>
                </div>
                
                 <button onClick={handleNewBooking} className="text-amber-400 hover:text-amber-300 font-semibold">
                    Make a New Booking
                </button>
            </div>
        );
    };

    const renderStep = () => {
        switch (step) {
            case 'selection': return renderSelectionStep();
            case 'seating': return renderSeatingStep();
            case 'details': return renderDetailsStep();
            case 'confirmation': return renderConfirmationStep();
            default: return renderSelectionStep();
        }
    };

    return (
        <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {renderStep()}
            </div>
        </section>
    );
};

export default Booking;
