import { type Flight, type Seat, type PassengerDetails } from '../types';

interface TicketData {
    flight: Flight;
    seat: Seat;
    passenger: PassengerDetails;
    date: string;
}

// This function assumes jsPDF is loaded from a CDN as specified in index.html
declare const jspdf: any;

export const generateTicketPdf = (data: TicketData) => {
    const { flight, seat, passenger, date } = data;
    const { jsPDF } = jspdf;

    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [600, 250]
    });

    // Background
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(0, 0, 600, 250, 'F');
    
    // Header
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(245, 158, 11); // amber-500
    doc.text('WAVE AIRLINES', 20, 40);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(203, 213, 225); // slate-300
    doc.text('BOARDING PASS', 500, 40);

    // Main Details
    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184); // slate-400
    doc.text('PASSENGER NAME', 20, 80);
    doc.text('FROM', 20, 130);
    doc.text('TO', 150, 130);
    doc.text('DATE', 20, 180);
    doc.text('DEPARTS', 150, 180);
    doc.text('AIRCRAFT', 300, 180);
    doc.text('SEAT', 450, 180);

    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text(passenger.name.toUpperCase(), 20, 100);
    doc.text(flight.departureAirport, 20, 150);
    doc.text(flight.arrivalAirport, 150, 150);
    doc.text(date, 20, 200);
    doc.text(flight.departureTime, 150, 200);
    doc.text(flight.aircraft, 300, 200);
    doc.text(seat.number, 450, 200);


    // Dashed line
    doc.setLineDashPattern([2, 2], 0);
    doc.setDrawColor(100, 116, 139); // slate-500
    doc.line(20, 220, 580, 220);


    doc.save(`WaveAirlines-Ticket-${flight.departureAirport}-${flight.arrivalAirport}.pdf`);
};
