
import React from 'react';
import { type View } from '../types';

interface HomeProps {
    setView: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ setView }) => {
    return (
        <>
            {/* Hero Section */}
            <section
                className="relative h-[70vh] min-h-[500px] flex items-center justify-center text-center bg-cover bg-center"
                style={{ backgroundImage: "url('https://picsum.photos/seed/sky/1920/1080')" }}
            >
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 px-4">
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-4">
                        Experience Luxury in the <span className="gold-text">Skies</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto mb-8">
                        Connecting the world with unparalleled comfort and service. Your journey begins with Wave Airlines.
                    </p>
                    <button 
                        onClick={() => setView('book')}
                        className="bg-amber-500 text-slate-950 font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-all duration-300 transform hover:scale-105"
                    >
                        Book Your Journey
                    </button>
                </div>
            </section>

            {/* About Section */}
            <section className="py-20 bg-slate-900">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Welcome to Wave Airlines</h2>
                    <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-12">
                        Wave Airlines is a new standard in luxury air travel. With headquarters at JFK, Doha, and Incheon, we bridge continents, cultures, and people. Our commitment is to provide an exceptional travel experience from the moment you book until you arrive at your destination.
                    </p>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-slate-800 p-8 rounded-lg">
                            <h3 className="text-2xl font-semibold gold-text mb-2">Global Hubs</h3>
                            <p className="text-slate-400">Strategically located at JFK, DOH, and ICN to offer you the best connections worldwide.</p>
                        </div>
                        <div className="bg-slate-800 p-8 rounded-lg">
                            <h3 className="text-2xl font-semibold gold-text mb-2">Modern Fleet</h3>
                            <p className="text-slate-400">Fly on the latest generation of aircraft, ensuring safety, comfort, and efficiency.</p>
                        </div>
                        <div className="bg-slate-800 p-8 rounded-lg">
                            <h3 className="text-2xl font-semibold gold-text mb-2">Luxury Service</h3>
                            <p className="text-slate-400">From our lounges to our in-flight service, every detail is crafted for your comfort.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
