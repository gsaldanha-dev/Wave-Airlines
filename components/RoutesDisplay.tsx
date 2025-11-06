
import React, { useState } from 'react';
import { LONG_HAUL_ROUTES, MEDIUM_HAUL_ROUTES, SHORT_HAUL_ROUTES } from '../constants';
import { type Route } from '../types';

const RouteTable: React.FC<{ routes: Route[] }> = ({ routes }) => (
    <div className="overflow-x-auto">
        <table className="min-w-full bg-slate-800 rounded-lg">
            <thead className="bg-slate-700">
                <tr>
                    <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-300">Route</th>
                    <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-300">Aircraft</th>
                </tr>
            </thead>
            <tbody className="text-slate-200">
                {routes.map((route, index) => (
                    <tr key={index} className="border-b border-slate-700 hover:bg-slate-700/50">
                        <td className="py-3 px-4">{route.route}</td>
                        <td className="py-3 px-4 font-mono text-amber-400">{route.aircraft}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);


const RoutesDisplay: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'long' | 'medium' | 'short'>('long');

    const tabs = [
        { id: 'long', label: 'Long-Haul Routes' },
        { id: 'medium', label: 'Medium-Haul Routes' },
        { id: 'short', label: 'Short-Haul Routes' },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'long':
                return <RouteTable routes={LONG_HAUL_ROUTES} />;
            case 'medium':
                return <RouteTable routes={MEDIUM_HAUL_ROUTES} />;
            case 'short':
                return <RouteTable routes={SHORT_HAUL_ROUTES} />;
            default:
                return null;
        }
    };

    return (
        <section className="py-16 bg-slate-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">Our Global Network</h2>
                <p className="text-lg text-slate-300 text-center max-w-2xl mx-auto mb-12">Explore our extensive network of destinations across the globe.</p>
                
                <div className="mb-8 flex justify-center border-b border-slate-700">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as 'long' | 'medium' | 'short')}
                            className={`py-3 px-6 font-semibold text-lg transition-colors duration-300 ${
                                activeTab === tab.id
                                    ? 'border-b-2 gold-border gold-text'
                                    : 'text-slate-400 hover:text-amber-400'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="transition-opacity duration-500">
                    {renderContent()}
                </div>
            </div>
        </section>
    );
};

export default RoutesDisplay;
