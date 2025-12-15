import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-500 via-red-600 to-red-700 text-white pt-20 pb-10 relative overflow-hidden border-t-4 border-red-400/30">
            {/* Background Decoration */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay pointer-events-none"></div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <img src="https://caddcentre.com/assets/images/cadd_centre_logo.svg" alt="Logo" className="h-10 w-auto brightness-0 invert opacity-90" />
                        </div>
                        <p className="text-sm leading-relaxed text-red-200 max-w-xs">
                            Celebrating 21 years of excellence in innovation and skill development. Empowering the next generation of engineers and designers since 2004.
                        </p>
                        <div className="flex gap-4 pt-2">
                            {[
                                { icon: <Facebook size={18} />, href: "#" },
                                { icon: <Twitter size={18} />, href: "#" },
                                { icon: <Instagram size={18} />, href: "#" },
                                { icon: <Linkedin size={18} />, href: "#" }
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.href}
                                    className="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center text-red-200 hover:bg-white hover:text-red-900 transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Explore</h4>
                        <ul className="space-y-3">
                            {['About Us', 'Achievements', 'Events', 'Gallery', 'Projects'].map((item) => (
                                <li key={item}>
                                    <Link
                                        to={`/${item.toLowerCase().replace(' ', '')}`}
                                        className="text-red-200 hover:text-white hover:translate-x-1 transition-all inline-block"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Courses (New Column for visual balance) */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Popular Skills</h4>
                        <ul className="space-y-3">
                            {['AutoCAD', 'SolidWorks', 'Revit', 'ANSYS', 'CATIA', '3ds Max'].map((skill) => (
                                <li key={skill} className="text-red-200 text-sm hover:text-white transition-colors cursor-default">
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-red-200">
                            <li className="flex items-start gap-3">
                                <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></span>
                                <span>123 Education Street<br />Tech District, City - 560001</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></span>
                                <span className="hover:text-white transition-colors cursor-pointer">+91 12345 67890</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></span>
                                <span className="hover:text-white transition-colors cursor-pointer">info@caddcentre.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-red-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-red-300">
                        © {new Date().getFullYear()} CADD Centre. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-xs text-red-300 font-medium">
                        <span>AI Disclusure</span>
                        <span>Privacy Policy</span>
                        <span>Terms of Service</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
