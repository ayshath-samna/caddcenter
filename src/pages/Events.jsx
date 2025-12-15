import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock } from 'lucide-react';

const Events = () => {
    useEffect(() => {
        document.title = "Events | CADD Centre 21 Years";
    }, []);

    const schedule = [
        { time: '10:00 AM', title: 'Grand Inauguration', desc: 'Opening ceremony with keynote speech by our Founder followed by lamp lighting.', type: 'ceremony' },
        { time: '11:30 AM', title: 'Alumni Success Stories', desc: 'Hear from our distinguished alumni who have made a mark in top global companies.', type: 'talk' },
        { time: '01:00 PM', title: 'Networking Lunch', desc: 'Connect with industry peers, mentors, and faculty over a gourmet spread.', type: 'break' },
        { time: '02:00 PM', title: 'Innovation Showcase', desc: 'Exhibition of award-winning student projects in CAD, CAM, and CAE.', type: 'exhibit' },
        { time: '04:00 PM', title: 'Awards & Cultural Gala', desc: 'Distribution of excellence awards followed by cultural performances.', type: 'ceremony' },
    ];

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Hero Banner */}
            <div className="relative pt-32 pb-48 overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-500 via-red-600 to-red-700 text-white">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
                <div className="absolute inset-0">
                    <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
                    <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-50 to-transparent"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-2 px-6 rounded-full bg-white/10 border border-white/20 text-white font-medium mb-6 backdrop-blur-md tracking-wider uppercase text-sm">
                            Join the Celebration
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight !leading-tight drop-shadow-lg">
                            21st Anniversary <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 to-yellow-100">Gala Event</span>
                        </h1>

                        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-10 text-lg font-medium text-red-50">
                            <div className="flex items-center gap-3 bg-red-900/30 px-6 py-3 rounded-2xl backdrop-blur-sm border border-red-500/30">
                                <Calendar className="text-orange-300" size={24} />
                                <span>December 15, 2025</span>
                            </div>
                            <div className="flex items-center gap-3 bg-red-900/30 px-6 py-3 rounded-2xl backdrop-blur-sm border border-red-500/30">
                                <MapPin className="text-orange-300" size={24} />
                                <span>Grand Convention Hall</span>
                            </div>
                        </div>

                        <button className="px-10 py-4 bg-white text-red-700 rounded-full font-bold hover:bg-orange-50 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(0,0,0,0.3)]">
                            Reserve Your Seat
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Schedule Timeline */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 pb-24">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12"
                >
                    <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Event Schedule</h2>
                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-red-100 block"></div>

                        <div className="space-y-12">
                            {schedule.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ delay: index * 0.1 }}
                                    className={`flex flex-col md:flex-row gap-8 relative ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
                                >
                                    {/* Timeline Dot */}
                                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-md z-10 mt-1.5"></div>

                                    {/* Time (Phone: next to content, Desktop: opposite side) */}
                                    <div className={`pl-12 md:pl-0 md:w-1/2 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                                        <span className="inline-block py-1 px-3 rounded-lg bg-red-50 text-red-600 font-bold font-mono text-sm tracking-wide">
                                            {item.time}
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <div className={`pl-12 md:pl-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                                        <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Registration CTA */}
            <section className="py-20 bg-white border-t border-slate-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">Don't Miss Out!</h2>
                    <p className="text-lg text-slate-600 mb-10">
                        Join us for an evening of celebration, networking, and inspiration. Limited seats available for the general public and alumni.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors">
                            Contact Organizers
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Events;
