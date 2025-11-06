
import React from 'react';
import { AIRCRAFT_FLEET } from '../constants';

const FleetDisplay: React.FC = () => {
    return (
        <section className="py-16 bg-slate-950">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">Our Modern Fleet</h2>
                <p className="text-lg text-slate-300 text-center max-w-2xl mx-auto mb-12">We operate a young and technologically advanced fleet to ensure the highest standards of safety and comfort.</p>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {AIRCRAFT_FLEET.map((aircraft, index) => (
                        <div key={index} className="bg-slate-900 rounded-lg overflow-hidden shadow-lg border border-slate-800 transform transition-transform duration-300 hover:-translate-y-2">
                            <img src={aircraft.imageUrl} alt={aircraft.name} className="w-full h-56 object-cover" />
                            <div className="p-6">
                                <h3 className="text-2xl font-bold gold-text mb-2">{aircraft.name}</h3>
                                <p className="text-slate-300">
                                    {aircraft.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                 <p className="text-center mt-12 text-slate-400 italic">More aircraft images coming soon.</p>
            </div>
        </section>
    );
};

export default FleetDisplay;
