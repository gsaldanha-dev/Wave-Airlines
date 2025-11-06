import React, { useState } from 'react';
import { type Seat, type SeatLayout } from '../types';
import { SeatIcon } from './icons/SeatIcon';

const B787_LAYOUT: SeatLayout = {
    'Boeing 787-9': {
        rows: [
            { type: 'divider' },
            // First Class
            { type: 'seats', seats: [{ id: '1A', number: '1A', isAvailable: true, class: 'first' }, { id: '1K', number: '1K', isAvailable: false, class: 'first' }] },
            { type: 'seats', seats: [{ id: '2A', number: '2A', isAvailable: true, class: 'first' }, { id: '2K', number: '2K', isAvailable: true, class: 'first' }] },
            { type: 'divider' },
            // Business Class
            { type: 'seats', seats: [{ id: '5A', number: '5A', isAvailable: true, class: 'business' }, { id: '5E', number: '5E', isAvailable: false, class: 'business' }, { id: '5K', number: '5K', isAvailable: true, class: 'business' }] },
            { type: 'seats', seats: [{ id: '6A', number: '6A', isAvailable: true, class: 'business' }, { id: '6E', number: '6E', isAvailable: true, class: 'business' }, { id: '6K', number: '6K', isAvailable: false, class: 'business' }] },
            { type: 'seats', seats: [{ id: '7A', number: '7A', isAvailable: false, class: 'business' }, { id: '7E', number: '7E', isAvailable: true, class: 'business' }, { id: '7K', number: '7K', isAvailable: true, class: 'business' }] },
             { type: 'divider' },
             { type: 'exit' },
            // Economy Class
            { type: 'seats', seats: [{ id: '20A', number: '20A', isAvailable: true, class: 'economy' }, { id: '20B', number: '20B', isAvailable: true, class: 'economy' }, { id: '20C', number: '20C', isAvailable: false, class: 'economy' }, { id: '20D', number: '20D', isAvailable: true, class: 'economy' }, { id: '20E', number: '20E', isAvailable: false, class: 'economy' }, { id: '20F', number: '20F', isAvailable: true, class: 'economy' }, { id: '20G', number: '20G', isAvailable: true, class: 'economy' }, { id: '20H', number: '20H', isAvailable: false, class: 'economy' }, { id: '20J', number: '20J', isAvailable: true, class: 'economy' }] },
            { type: 'seats', seats: [{ id: '21A', number: '21A', isAvailable: false, class: 'economy' }, { id: '21B', number: '21B', isAvailable: true, class: 'economy' }, { id: '21C', number: '21C', isAvailable: true, class: 'economy' }, { id: '21D', number: '21D', isAvailable: true, class: 'economy' }, { id: '21E', number: '21E', isAvailable: true, class: 'economy' }, { id: '21F', number: '21F', isAvailable: false, class: 'economy' }, { id: '21G', number: '21G', isAvailable: true, class: 'economy' }, { id: '21H', number: '21H', isAvailable: true, class: 'economy' }, { id: '21J', number: '21J', isAvailable: false, class: 'economy' }] },
            { type: 'seats', seats: [{ id: '22A', number: '22A', isAvailable: true, class: 'economy' }, { id: '22B', number: '22B', isAvailable: true, class: 'economy' }, { id: '22C', number: '22C', isAvailable: true, class: 'economy' }, { id: '22D', number: '22D', isAvailable: false, class: 'economy' }, { id: '22E', number: '22E', isAvailable: true, class: 'economy' }, { id: '22F', number: '22F', isAvailable: true, class: 'economy' }, { id: '22G', number: '22G', isAvailable: true, class: 'economy' }, { id: '22H', number: '22H', isAvailable: false, class: 'economy' }, { id: '22J', number: '22J', isAvailable: true, class: 'economy' }] },
        ]
    }
};

interface SeatMapProps {
    aircraft: string;
    onSeatSelect: (seat: Seat) => void;
}

const SeatMap: React.FC<SeatMapProps> = ({ aircraft, onSeatSelect }) => {
    const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
    const layout = B787_LAYOUT[aircraft] || B787_LAYOUT['Boeing 787-9'];

    const handleSelect = (seat: Seat) => {
        if (seat.isAvailable) {
            setSelectedSeat(seat);
        }
    };

    const getSeatClass = (seat: Seat) => {
        if (selectedSeat?.id === seat.id) return 'text-amber-500';
        if (!seat.isAvailable) return 'text-slate-600 cursor-not-allowed';
        return 'text-slate-400 hover:text-amber-400 cursor-pointer';
    };

    const getClassConfig = (seatClass: Seat['class']) => {
        switch(seatClass) {
            case 'first': return { size: 'w-12 h-12', label: 'First Class' };
            case 'business': return { size: 'w-10 h-10', label: 'Business Class' };
            case 'economy': return { size: 'w-8 h-8', label: 'Economy Class' };
        }
    }

    return (
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 max-w-4xl mx-auto">
            <div className="flex justify-center items-center space-x-6 mb-6 pb-4 border-b border-slate-700">
                <div className="flex items-center"><SeatIcon className="w-5 h-5 text-slate-400 mr-2" /> Available</div>
                <div className="flex items-center"><SeatIcon className="w-5 h-5 text-slate-600 mr-2" /> Occupied</div>
                <div className="flex items-center"><SeatIcon className="w-5 h-5 text-amber-500 mr-2" /> Selected</div>
            </div>
            
            <div className="flex flex-col items-center space-y-2 p-4 bg-slate-900/50 rounded-lg">
                {layout.rows.map((row, rowIndex) => {
                    if (row.type === 'divider') {
                        const prevClass = layout.rows[rowIndex - 1]?.seats?.[0]?.class;
                        const nextClass = layout.rows[rowIndex + 1]?.seats?.[0]?.class;
                        const label = nextClass ? getClassConfig(nextClass).label : '';
                        return (
                            <div key={`divider-${rowIndex}`} className="w-full my-4 text-center">
                                <span className="text-sm font-bold text-slate-400 tracking-widest uppercase">{label}</span>
                            </div>
                        )
                    }
                     if (row.type === 'exit') {
                        return (
                             <div key={`exit-${rowIndex}`} className="w-full h-8 my-2 bg-slate-700 rounded flex items-center justify-center text-xs font-bold text-slate-400 tracking-widest">EXIT ROW</div>
                        )
                    }
                    return (
                        <div key={rowIndex} className="flex justify-center items-center w-full gap-x-1 sm:gap-x-2">
                            {row.seats?.map((seat) => (
                                <button
                                    key={seat.id}
                                    onClick={() => handleSelect(seat)}
                                    disabled={!seat.isAvailable}
                                    className={`flex items-center justify-center transition-colors duration-200 rounded ${getClassConfig(seat.class).size} ${getSeatClass(seat)}`}
                                    aria-label={`Seat ${seat.number}`}
                                >
                                    <SeatIcon />
                                </button>
                            ))}
                        </div>
                    );
                })}
            </div>

            {selectedSeat && (
                <div className="mt-6 text-center">
                    <p className="text-lg">You have selected seat <span className="font-bold gold-text">{selectedSeat.number}</span></p>
                    <button 
                        onClick={() => onSeatSelect(selectedSeat)}
                        className="mt-4 bg-amber-500 text-slate-950 font-bold py-3 px-12 rounded-full text-lg hover:bg-amber-400 transition-all duration-300"
                    >
                        Proceed to Payment
                    </button>
                </div>
            )}
        </div>
    );
};

export default SeatMap;