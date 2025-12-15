import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, History } from 'lucide-react';

const About = () => {
    useEffect(() => {
        document.title = "About Us | CADD Centre 21 Years";
    }, []);
    const milestones = [
        { year: '2004', title: 'Inception', desc: 'CADD Centre was established with a vision to provide quality technical training.' },
        { year: '2009', title: '500+ Students', desc: 'Reached the milestone of training 500 students within 5 years.' },
        { year: '2014', title: 'New Campus', desc: 'Expanded to a larger, state-of-the-art facility to accommodate growing demand.' },
        { year: '2019', title: 'Best Training Award', desc: 'Recognized as the best CAD training institute in the region.' },
        { year: '2025', title: '21st Anniversary', desc: 'Celebrating two decades of excellence and innovation in skill development.' },
    ];

    return (
        <div className="py-20 bg-white">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold text-gray-900 mb-6">Our Journey</h1>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        From humble beginnings to a leading institution, explore the history and values that define CADD Centre.
                    </p>
                </div>
            </div>

            {/* Vision & Mission */}
            <div className="bg-brand-50 py-20 mb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white p-10 rounded-2xl shadow-sm"
                        >
                            <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-6">
                                <Eye size={32} />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
                            <p className="text-gray-600 leading-relaxed">
                                To be the world's leading skill development organization, empowering individuals to achieve their career goals through high-quality training and certification.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white p-10 rounded-2xl shadow-sm"
                        >
                            <div className="w-16 h-16 bg-accent-100 text-accent-600 rounded-full flex items-center justify-center mb-6">
                                <Target size={32} />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                            <p className="text-gray-600 leading-relaxed">
                                To provide industry-relevant technical skills, foster innovation, and bridge the gap between academic learning and industry requirements.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Timeline */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Milestones & History</h2>
                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
                    {milestones.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                        >
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                <div className="w-3 h-3 bg-brand-600 rounded-full"></div>
                            </div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                                    <span className="text-sm font-semibold text-brand-600 bg-brand-50 px-2 py-1 rounded">{item.year}</span>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
