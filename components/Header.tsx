import React, { useState } from 'react';
import { type View } from '../types';
import { PlaneIcon } from './icons/PlaneIcon';

interface HeaderProps {
    currentView: View;
    setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems: { id: View; label: string }[] = [
        { id: 'home', label: 'Home' },
        { id: 'fleet', label: 'Our Fleet' },
        { id: 'routes', label: 'Routes' },
        { id: 'contact', label: 'Contact' },
    ];

    const NavLink: React.FC<{ view: View; label: string }> = ({ view, label }) => (
        <button
            onClick={() => {
                setView(view);
                setIsMenuOpen(false);
            }}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                currentView === view
                    ? 'text-amber-400'
                    : 'text-slate-300 hover:text-amber-400'
            }`}
        >
            {label}
        </button>
    );

    const WifiLink: React.FC<{ isMobile?: boolean }> = ({ isMobile }) => (
        <button
            onClick={() => {
                setView('wifi');
                if (isMobile) setIsMenuOpen(false);
            }}
            className={isMobile 
                ? 'block w-full text-left px-4 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-amber-400'
                : `px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 text-slate-300 hover:text-amber-400 ${currentView === 'wifi' ? 'text-amber-400' : ''}`
            }
        >
            Onboard WiFi
        </button>
    );

    return (
        <header className="bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50 border-b border-slate-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('home')}>
                        <PlaneIcon className="h-6 w-6 text-amber-500" />
                        <span className="text-xl font-bold text-white">WAVE AIRLINES</span>
                    </div>
                    <div className="hidden md:flex items-center space-x-4">
                        {navItems.map(item => <NavLink key={item.id} view={item.id} label={item.label} />)}
                        <WifiLink />
                        <button
                            onClick={() => setView('book')}
                            className="bg-amber-500 text-slate-950 font-bold py-2 px-4 rounded-full text-sm hover:bg-amber-400 transition-all duration-300"
                        >
                            Book Now
                        </button>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300 hover:text-white">
                             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map(item => <NavLink key={item.id} view={item.id} label={item.label} />)}
                        <WifiLink isMobile />
                         <button
                            onClick={() => {
                                setView('book');
                                setIsMenuOpen(false);
                            }}
                            className="w-full text-left bg-amber-500 text-slate-950 font-bold mt-2 py-2 px-4 rounded-md text-sm hover:bg-amber-400 transition-all duration-300"
                        >
                            Book Now
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
