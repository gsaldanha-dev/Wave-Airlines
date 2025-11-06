
import React from 'react';
import { PlaneIcon } from './icons/PlaneIcon';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 border-t border-slate-800">
            <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <div className="flex items-center space-x-2">
                        <PlaneIcon className="h-6 w-6 text-amber-500" />
                        <span className="text-xl font-bold text-white">WAVE AIRLINES</span>
                    </div>
                    <p className="text-slate-400 text-sm">
                        &copy; {new Date().getFullYear()} Wave Airlines. All Rights Reserved.
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="text-slate-400 hover:text-amber-400">Privacy Policy</a>
                        <a href="#" className="text-slate-400 hover:text-amber-400">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
