import React, { useState, useEffect, useRef } from 'react';

// --- Mock Data and Types ---
const MOCK_SSIDS = [
    { ssid: 'Terminal_Free_WiFi', lock: false, rssi: -68 },
    { ssid: 'WAVE_ONBOARD_WIFI', lock: true, rssi: -52, captive: true },
    { ssid: 'CoffeeSpot', lock: true, rssi: -81 },
];
type Ssid = typeof MOCK_SSIDS[0];
type Step = 'ssid' | 'login' | 'connecting' | 'connected';

// --- Helper Functions ---
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

const RssiBars: React.FC<{ dbm: number }> = ({ dbm }) => {
    const lvl = dbm > -60 ? 4 : dbm > -70 ? 3 : dbm > -80 ? 2 : 1;
    let out = '';
    for (let i = 1; i <= 4; i++) { out += i <= lvl ? '▮' : '▯'; }
    return <>{out} {dbm} dBm</>;
};

const OnboardWifi: React.FC = () => {
    const [step, setStep] = useState<Step>('ssid');
    const [selectedSsid, setSelectedSsid] = useState<Ssid | null>(null);
    const [form, setForm] = useState({ flight: '', seat: '', lname: '', terms: false });
    const [isLoginReady, setIsLoginReady] = useState(false);
    const [connStatus, setConnStatus] = useState({ auth: 'Pending', dhcp: 'Pending', portal: 'Pending' });
    const [dashboardData, setDashboardData] = useState({ ip: '', flight: '', seat: '', name: '', q: 0, sig: 0, noi: 0 });
    const [speedTest, setSpeedTest] = useState({ down: '—', up: '—', lat: '—' });

    const meterRefs = {
        m1: useRef<HTMLDivElement>(null), m2: useRef<HTMLDivElement>(null), m3: useRef<HTMLDivElement>(null),
        qBar: useRef<HTMLDivElement>(null), spd: useRef<HTMLDivElement>(null),
    };

    // --- Effects ---
    useEffect(() => {
        const waveSsid = MOCK_SSIDS.find(s => s.ssid === 'WAVE_ONBOARD_WIFI');
        if (waveSsid) setSelectedSsid(waveSsid);
    }, []);

    useEffect(() => {
        const { flight, seat, lname, terms } = form;
        setIsLoginReady(!!(flight.trim() && seat.trim() && lname.trim() && terms));
    }, [form]);

    // --- Animations ---
    const animateMeter = (el: HTMLDivElement | null, from: number, to: number, dur: number) => {
        if (!el) return;
        const t0 = performance.now();
        const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / dur);
            const val = from + (to - from) * p;
            el.style.width = `${val}%`;
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    const runConnectAnimation = async () => {
        const ip = `192.168.10.${Math.floor(rand(15, 199))}`;
        setDashboardData(prev => ({...prev, ip}));

        setConnStatus(prev => ({...prev, auth: 'Authenticating…'}));
        animateMeter(meterRefs.m1.current, 0, 75, 700);
        await wait(800);
        setConnStatus(prev => ({...prev, auth: 'OK'}));
        animateMeter(meterRefs.m1.current, 75, 100, 250);

        setConnStatus(prev => ({...prev, dhcp: 'Requesting IP…'}));
        animateMeter(meterRefs.m2.current, 0, 65, 650);
        await wait(750);
        setConnStatus(prev => ({...prev, dhcp: 'OK'}));
        animateMeter(meterRefs.m2.current, 65, 100, 250);
        
        setConnStatus(prev => ({...prev, portal: 'Granting local access…'}));
        animateMeter(meterRefs.m3.current, 0, 80, 700);
        await wait(800);
        setConnStatus(prev => ({...prev, portal: 'OK'}));
        animateMeter(meterRefs.m3.current, 80, 100, 250);
        
        await wait(250);
    };

    // --- Handlers ---
    const handleLogin = async () => {
        showStep('connecting');
        const q = Math.floor(rand(55, 92));
        setDashboardData(prev => ({
            ...prev,
            flight: form.flight.toUpperCase(),
            seat: form.seat.toUpperCase(),
            name: form.lname.toUpperCase(),
            q,
            sig: Math.floor(rand(-65, -50)),
            noi: Math.floor(rand(-95, -88)),
        }));
        await runConnectAnimation();
        showStep('connected');
    };
    
    const runSpeedTest = () => {
        if(meterRefs.spd.current) meterRefs.spd.current.style.width = '0%';
        animateMeter(meterRefs.spd.current, 0, 100, 800);
        setTimeout(() => setSpeedTest(prev => ({ ...prev, down: rand(15, 55).toFixed(1) })), 500);
        setTimeout(() => setSpeedTest(prev => ({ ...prev, up: rand(5, 12).toFixed(1) })), 700);
        setTimeout(() => setSpeedTest(prev => ({ ...prev, lat: rand(480, 820).toFixed(0) })), 900);
    };

    const showStep = (s: Step) => {
        setStep(s);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // --- CSS Classes ---
    const cardClass = "bg-slate-800 border border-slate-700 rounded-lg p-4";
    const btnClass = "bg-amber-500 text-slate-950 font-bold py-2 px-4 rounded-md disabled:opacity-60 disabled:cursor-not-allowed";
    const pillClass = "py-1 px-3 rounded-full bg-slate-700 border border-slate-600 text-sm";
    
    // --- Render Logic ---
    return (
        <div className="py-16 bg-slate-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-3xl font-extrabold tracking-widest text-center">WAVE ONBOARD WIFI</h1>
            <p className="text-slate-400 text-center mt-2 mb-6">Connect to <span className="font-bold text-sky-400 tracking-wider">WAVE_ONBOARD_WIFI</span> and sign in with your flight details.</p>

            {step === 'ssid' && (
                <div className={`${cardClass} animate-fade-in`}>
                    <div className="flex justify-between items-center mb-4">
                        <div className="text-xl font-bold">Available Networks</div>
                        <span className={`${pillClass} flex items-center gap-2`}>Wi-Fi Scanner <span className="dots"><span className="dot"></span><span className="dot"></span><span className="dot"></span></span></span>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {MOCK_SSIDS.map((n) => (
                            <button key={n.ssid} onClick={() => setSelectedSsid(n)} className={`text-left p-3 rounded-md border ${selectedSsid?.ssid === n.ssid ? 'bg-sky-900/50 border-sky-500' : 'bg-slate-700 border-slate-600'}`}>
                                <div className="flex justify-between items-center">
                                    <div className="font-bold">{n.ssid}</div>
                                    <div className="text-slate-400 text-sm"><RssiBars dbm={n.rssi} /> {n.lock ? '🔒' : ''}</div>
                                </div>
                                <div className="text-slate-400 text-sm">{n.captive ? 'Captive portal available' : 'Standard network'}</div>
                            </button>
                        ))}
                    </div>
                     <div className="flex justify-between items-center mt-4">
                        <div className="text-slate-400 text-sm">Tip: Selecting <b>WAVE_ONBOARD_WIFI</b> will open the captive portal.</div>
                        <button onClick={() => showStep('login')} disabled={selectedSsid?.ssid !== 'WAVE_ONBOARD_WIFI'} className={btnClass}>Continue</button>
                    </div>
                </div>
            )}
            
            {step === 'login' && (
                <div className={`${cardClass} animate-fade-in`}>
                    <div className="flex justify-between items-center mb-4">
                        <div className="text-xl font-bold">Flight Sign-In</div>
                        <span className={pillClass}>Secure Session</span>
                    </div>
                     <div className="grid gap-4 sm:grid-cols-3">
                        <div><label className="block mb-1 font-semibold">Flight Number</label><input type="text" placeholder="e.g. WV123" value={form.flight} onChange={e => setForm({...form, flight: e.target.value})} className="w-full bg-slate-700 p-2 rounded-md border border-slate-600" /></div>
                        <div><label className="block mb-1 font-semibold">Seat</label><input type="text" placeholder="e.g. 12A" value={form.seat} onChange={e => setForm({...form, seat: e.target.value})} className="w-full bg-slate-700 p-2 rounded-md border border-slate-600" /></div>
                        <div><label className="block mb-1 font-semibold">Last Name</label><input type="text" placeholder="e.g. Silva" value={form.lname} onChange={e => setForm({...form, lname: e.target.value})} className="w-full bg-slate-700 p-2 rounded-md border border-slate-600" /></div>
                    </div>
                    <label className="flex items-center gap-2 mt-4"><input type="checkbox" checked={form.terms} onChange={e => setForm({...form, terms: e.target.checked})} /> I accept the <span className="text-sky-400 underline cursor-pointer" onClick={() => alert('Wi-Fi Terms (demo):\n• Access to local services is prioritized.\n• Internet may be filtered or metered.')}>Wi-Fi Terms</span> & privacy policy.</label>
                    <div className="flex justify-between items-center mt-4">
                        <button onClick={() => showStep('ssid')} className={`${btnClass} bg-slate-600`}>Back</button>
                        <button onClick={handleLogin} disabled={!isLoginReady} className={btnClass}>Connect</button>
                    </div>
                </div>
            )}
            
            {step === 'connecting' && (
                <div className={`${cardClass} animate-fade-in`}>
                     <div className="flex justify-between items-center mb-4">
                        <div className="text-xl font-bold">Connecting to <span className="font-bold text-sky-400 tracking-wider">WAVE_ONBOARD_WIFI</span></div>
                        <span className={`${pillClass} flex items-center gap-2`}><span className="dots"><span className="dot"></span><span className="dot"></span><span className="dot"></span></span> Working</span>
                    </div>
                    <div className="space-y-3">
                        <div className={cardClass}><div className="flex justify-between">Authentication <span className={`${pillClass} ${connStatus.auth === 'OK' && 'text-green-400'}`}>{connStatus.auth}</span></div><div className="h-2 bg-slate-700 rounded-full mt-2 overflow-hidden"><div ref={meterRefs.m1} className="h-full bg-green-500 transition-width duration-300"></div></div></div>
                        <div className={cardClass}><div className="flex justify-between">DHCP / IP Lease <span className={`${pillClass} ${connStatus.dhcp === 'OK' && 'text-green-400'}`}>{connStatus.dhcp}</span></div><div className="h-2 bg-slate-700 rounded-full mt-2 overflow-hidden"><div ref={meterRefs.m2} className="h-full bg-green-500 transition-width duration-300"></div></div></div>
                        <div className={cardClass}><div className="flex justify-between">Captive Portal <span className={`${pillClass} ${connStatus.portal === 'OK' && 'text-green-400'}`}>{connStatus.portal}</span></div><div className="h-2 bg-slate-700 rounded-full mt-2 overflow-hidden"><div ref={meterRefs.m3} className="h-full bg-green-500 transition-width duration-300"></div></div></div>
                    </div>
                </div>
            )}

            {step === 'connected' && (
                <div className={`${cardClass} animate-fade-in`}>
                     <div className="flex justify-between items-center mb-4">
                        <div className="text-xl font-bold">You’re connected ✅</div>
                        <span className={pillClass}>IP — {dashboardData.ip}</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className={cardClass}><div className="flex justify-between"><div>Network</div><div className={pillClass}>WAVE_ONBOARD_WIFI</div></div><div className="text-sm text-slate-400 mt-1">Band: 5 GHz (802.11ac)</div></div>
                        <div className={cardClass}><div className="flex justify-between"><div>Flight</div><div className={pillClass}>{dashboardData.flight}</div></div><div className="text-sm text-slate-400 mt-1">Seat: {dashboardData.seat} | Passenger: {dashboardData.name}</div></div>
                        <div className={cardClass}><div className="flex justify-between">Connection Quality <span className={pillClass}>{dashboardData.q > 80 ? 'Excellent' : 'Good'}</span></div><div className="h-2 bg-slate-700 rounded-full mt-2 overflow-hidden"><div ref={meterRefs.qBar} style={{width: `${dashboardData.q}%`}} className="h-full bg-green-500"></div></div><div className="text-sm text-slate-400 mt-1">Signal: {dashboardData.sig} dBm</div></div>
                        <div className={cardClass}>
                            <div className="flex justify-between items-center">Speed / Latency Test <button onClick={runSpeedTest} className={`${btnClass} bg-slate-600`}>Run</button></div>
                            <div className="h-2 bg-slate-700 rounded-full mt-2 overflow-hidden"><div ref={meterRefs.spd} className="h-full bg-sky-500 transition-width duration-300"></div></div>
                            <div className="flex gap-2 text-sm mt-2 flex-wrap"><span className={pillClass}>Down: <b>{speedTest.down}</b> Mbps</span><span className={pillClass}>Up: <b>{speedTest.up}</b> Mbps</span><span className={pillClass}>Latency: <b>{speedTest.lat}</b> ms</span></div>
                        </div>
                    </div>
                </div>
            )}
            
            <style>{`
                .animate-fade-in { animation: fade .3s ease; }
                @keyframes fade{ from{ opacity:0; transform:translateY(8px) } to{ opacity:1; transform:translateY(0) } }
                .dots{ display:inline-flex; gap:4px; align-items:center; }
                .dot{ width:6px; height:6px; border-radius:50%; background:#2b3954; animation:blink 1.2s infinite; }
                .dot:nth-child(2){ animation-delay:.2s } .dot:nth-child(3){ animation-delay:.4s }
                @keyframes blink{ 50%{ background:#4b74c9 } }
            `}</style>
        </div>
        </div>
    );
};

export default OnboardWifi;
