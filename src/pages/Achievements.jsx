import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Briefcase, Star } from 'lucide-react';

const Achievements = () => {
    useEffect(() => {
        document.title = "Achievements | CADD Centre 21 Years";
    }, []);
    const stats = [
        { label: 'Students Trained', value: '10,000+', icon: <Users /> },
        { label: 'Corporate Partners', value: '500+', icon: <Briefcase /> },
        { label: 'Awards Won', value: '25+', icon: <Trophy /> },
        { label: 'Years of Excellence', value: '21', icon: <Star /> },
    ];

    const placements = [
        { name: 'John Doe', role: 'Design Engineer', company: 'Tesla', quote: "The training at CADD Centre was the launching pad for my career." },
        { name: 'Jane Smith', role: 'Architect', company: 'Foster + Partners', quote: "Incredible faculty and curriculum. Highly recommended!" },
        { name: 'Mike Johnson', role: 'CAD Specialist', company: 'Boeing', quote: "Practical skills that I use every day in my job." },
    ];

    return (
        <div className="py-20 bg-gray-50">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-6">Our Achievements</h1>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    Numbers speak louder than words. Here is a glimpse of our impact over the last 21 years.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-sm text-center"
                        >
                            <div className="w-12 h-12 mx-auto bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mb-4">
                                {stat.icon}
                            </div>
                            <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                            <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Placements / Testimonials */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Success Stories</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {placements.map((item, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                                    {/* Placeholder Avatar */}
                                    <svg className="w-full h-full text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                                    <p className="text-sm text-brand-600">{item.role} at {item.company}</p>
                                </div>
                            </div>
                            <p className="text-gray-600 italic leading-relaxed">"{item.quote}"</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Achievements;
