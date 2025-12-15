import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    useEffect(() => {
        document.title = "Home | CADD Centre 21 Years";
    }, []);

    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const scaleIn = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
    };

    return (
        <div className="overflow-hidden bg-white">
            {/* Hero Section */}
            <section className="relative bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-500 via-red-600 to-red-700 text-white py-32 lg:py-48 overflow-hidden min-h-screen flex items-center">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-1/2 -right-1/2 w-[1000px] h-[1000px] bg-white/10 rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{ scale: [1, 1.5, 1], rotate: [0, -15, 0] }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute -bottom-1/2 -left-1/2 w-[800px] h-[800px] bg-orange-500/20 rounded-full blur-3xl"
                    />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.span
                            variants={fadeInUp}
                            className="inline-block py-1.5 px-4 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-8 backdrop-blur-md tracking-wide shadow-sm"
                        >
                            Since 2004
                        </motion.span>
                        <motion.h1
                            variants={fadeInUp}
                            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight leading-tight drop-shadow-sm"
                        >
                            Celebrating <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 to-yellow-200 inline-block">21 Years</span> of <br className="hidden md:block" />
                            Excellence & Innovation
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-xl md:text-2xl text-red-50 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
                        >
                            Two decades of shaping careers, empowering engineers, and fostering skill development across the nation.
                        </motion.p>

                        <motion.div
                            variants={fadeInUp}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <Link
                                to="/about"
                                className="px-8 py-4 bg-white text-red-600 rounded-full font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2 shadow-xl shadow-black/5 hover:-translate-y-1 hover:shadow-2xl"
                            >
                                Our Journey <ArrowRight size={20} />
                            </Link>
                            <Link
                                to="/events"
                                className="px-8 py-4 bg-red-800/30 text-white border border-white/30 rounded-full font-bold hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center hover:-translate-y-1"
                            >
                                Anniversary Events
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Intro Section */}
            <section className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">Welcome to <span className="text-red-600">CADD Centre</span></h2>
                            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                For 21 years, we have been at the forefront of CAD/CAM/CAE training, helping students and professionals build successful careers. Our legacy is built on a foundation of quality education, industry-relevant curriculum, and state-of-the-art infrastructure.
                            </p>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                As we celebrate this milestone, we look back at our achievements and look forward to a future of continued innovation and excellence in skill development.
                            </p>
                            <Link to="/about" className="text-red-600 font-bold hover:text-red-700 flex items-center gap-2 group text-lg">
                                Read our full story <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                            className="relative"
                        >
                            <div className="aspect-[4/3] bg-slate-100 rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-200 relative group transform transition-transform duration-500 hover:scale-[1.02]">
                                <img
                                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80"
                                    alt="CADD Centre Training"
                                    className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                            </div>
                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="absolute -bottom-8 -left-8 bg-white p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 max-w-xs"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="p-4 bg-orange-50 text-orange-600 rounded-2xl">
                                        <Award size={32} />
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold text-slate-900">21+</p>
                                        <p className="text-sm font-medium text-slate-500">Years of Experience</p>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Highlights */}
            <section className="py-24 bg-slate-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-20"
                    >
                        <span className="text-orange-600 font-bold tracking-wider uppercase text-sm mb-3 block">Why Choose Us</span>
                        <h2 className="text-4xl font-bold text-slate-900 mb-6">World-Class Training</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto text-lg">We provide world-class training and certification to boost your career prospects.</p>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {[
                            { title: "Expert Faculty", icon: <Users size={32} />, desc: "Learn from industry experts with years of practical experience." },
                            { title: "Global Certification", icon: <Award size={32} />, desc: "Get recognized worldwide with our accredited certification programs." },
                            { title: "Flexible Batches", icon: <Calendar size={32} />, desc: "Weekend and weekday batches tailored to your schedule." }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeInUp}
                                whileHover={{ y: -10 }}
                                className="bg-white p-10 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_20px_40px_rgba(220,38,38,0.1)] hover:border-red-100 transition-all duration-300 group cursor-default"
                            >
                                <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-red-600 transition-colors">{item.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
