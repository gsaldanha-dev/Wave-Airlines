import React, { useState } from 'react';

const PhoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
);

const EmailIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
);

const LocationIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
);


const Contact: React.FC = () => {
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setTimeout(() => {
            setStatus('sent');
        }, 1500);
    };

    const headquarters = [
        { name: "JFK Headquarters", address: "John F. Kennedy International Airport, New York, USA" },
        { name: "DOH Headquarters", address: "Hamad International Airport, Doha, Qatar" },
        { name: "ICN Headquarters", address: "Incheon International Airport, Seoul, South Korea" }
    ];

    if (status === 'sent') {
        return (
            <div className="py-24 bg-slate-900 text-center">
                <h2 className="text-3xl font-bold gold-text mb-4">Message Sent!</h2>
                <p className="text-slate-200 text-lg">Thank you for contacting us. We will get back to you as soon as possible.</p>
                 <button
                    onClick={() => setStatus('idle')}
                    className="mt-8 bg-amber-500 text-slate-950 font-bold py-2 px-6 rounded-full hover:bg-amber-400 transition-all duration-300"
                >
                    Send Another Message
                </button>
            </div>
        );
    }

    return (
        <section className="py-16 bg-slate-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">Get In Touch</h2>
                <p className="text-lg text-slate-300 text-center max-w-2xl mx-auto mb-12">Have a question or need assistance? Our team is here to help.</p>

                <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto text-center">
                    <div className="bg-slate-800 p-8 rounded-lg">
                        <PhoneIcon className="h-10 w-10 mx-auto text-amber-500 mb-4" />
                        <h3 className="text-xl font-bold mb-2">Customer Service</h3>
                        <a href="tel:+18009283247" className="text-lg text-slate-300 hover:text-amber-400">+1 (800) WAVE-AIR</a>
                    </div>
                     <div className="bg-slate-800 p-8 rounded-lg">
                        <EmailIcon className="h-10 w-10 mx-auto text-amber-500 mb-4" />
                        <h3 className="text-xl font-bold mb-2">Email Us</h3>
                        <a href="mailto:contact@waveairlines.com" className="text-lg text-slate-300 hover:text-amber-400">contact@waveairlines.com</a>
                    </div>
                </div>

                <div className="text-center mb-16">
                    <h3 className="text-2xl md:text-3xl font-bold mb-8">Our Headquarters</h3>
                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {headquarters.map(hq => (
                            <div key={hq.name} className="bg-slate-800 p-8 rounded-lg">
                                 <LocationIcon className="h-10 w-10 mx-auto text-amber-500 mb-4" />
                                <h4 className="text-xl font-bold mb-2">{hq.name}</h4>
                                <p className="text-slate-400">{hq.address}</p>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="max-w-2xl mx-auto bg-slate-800 p-8 rounded-lg border border-slate-700">
                     <h3 className="text-2xl font-bold text-center mb-6">Send Us a Message</h3>
                     <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
                            <input type="text" id="name" required className="w-full bg-slate-700 border-slate-600 rounded-md p-3 text-white focus:ring-amber-500 focus:border-amber-500" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
                            <input type="email" id="email" required className="w-full bg-slate-700 border-slate-600 rounded-md p-3 text-white focus:ring-amber-500 focus:border-amber-500" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-1">Message</label>
                            <textarea id="message" rows={5} required className="w-full bg-slate-700 border-slate-600 rounded-md p-3 text-white focus:ring-amber-500 focus:border-amber-500"></textarea>
                        </div>
                        <div className="text-center">
                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="w-full md:w-auto bg-amber-500 text-slate-950 font-bold py-3 px-12 rounded-full text-lg hover:bg-amber-400 transition-all duration-300 disabled:bg-slate-600"
                            >
                                {status === 'sending' ? 'Sending...' : 'Send Message'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;