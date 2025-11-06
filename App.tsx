import React, { useState } from 'react';
import { type View } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Booking from './components/Booking';
import FleetDisplay from './components/FleetDisplay';
import RoutesDisplay from './components/RoutesDisplay';
import Contact from './components/Contact';
import OnboardWifi from './components/OnboardWifi';

function App() {
    const [view, setView] = useState<View>('home');

    const renderView = () => {
        switch (view) {
            case 'home':
                return <Home setView={setView} />;
            case 'book':
                return <Booking />;
            case 'fleet':
                return <FleetDisplay />;
            case 'routes':
                return <RoutesDisplay />;
            case 'contact':
                return <Contact />;
            case 'wifi':
                return <OnboardWifi />;
            default:
                return <Home setView={setView} />;
        }
    };

    return (
        <div className="bg-slate-950 text-white min-h-screen flex flex-col font-sans">
            <Header currentView={view} setView={setView} />
            <main className="flex-grow">
                {renderView()}
            </main>
            <Footer />
        </div>
    );
}

export default App;
