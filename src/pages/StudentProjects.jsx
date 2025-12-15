import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

const StudentProjects = () => {
    useEffect(() => {
        document.title = "Student Projects | CADD Centre 21 Years";
    }, []);
    const projects = [
        { title: 'Eco-Friendly Housing Complex', student: 'Sarah J.', tool: 'AutoCAD', desc: 'Sustainable housing design optimising natural light and ventilation.', image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80' },
        { title: 'Robotic Arm Mechanism', student: 'Mike R.', tool: 'SolidWorks', desc: '3D model and simulation of a 6-axis robotic arm for industrial assembly.', image: 'https://images.unsplash.com/photo-1617042375876-a13e36732a04?auto=format&fit=crop&q=80' },
        { title: 'HVAC System Layout', student: 'Priya K.', tool: 'Revit MEP', desc: 'Complete HVAC layout for a 10-story commercial building.', image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80' },
        { title: 'Bridge Structural Analysis', student: 'Ahmed T.', tool: 'ANSYS', desc: 'Load testing and structural integrity analysis of a suspension bridge.', image: 'https://images.unsplash.com/photo-1545558014-a15de98b611e?auto=format&fit=crop&q=80' },
        { title: 'Interior Design - Modern Loft', student: 'Emily W.', tool: '3ds Max', desc: 'Photorealistic rendering of a modern urban loft apartment.', image: 'https://images.unsplash.com/photo-1502005229766-93976a177f6d?auto=format&fit=crop&q=80' },
        { title: 'Automotive Chassis Design', student: 'David L.', tool: 'CATIA', desc: 'Aerodynamic chassis design for a concept electric vehicle.', image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80' },
    ];

    return (
        <div className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">Student Showcase</h1>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-16">
                    Witness the creativity and technical expertise of our students. These projects demonstrate mastery of industry-standard tools.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -8 }}
                            className="bg-white rounded-xl shadow-lg shadow-gray-200/50 border border-gray-100 overflow-hidden flex flex-col"
                        >
                            <div className="h-48 bg-gray-200 relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-red-600 shadow-sm uppercase tracking-wider z-10">
                                    {project.tool}
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                                <p className="text-sm text-gray-500 mb-4 font-medium flex-grow">By {project.student}</p>
                                <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.desc}</p>
                                <button className="mt-auto w-full py-2 border border-brand-200 text-brand-600 rounded-lg hover:bg-brand-50 transition-colors font-medium text-sm">
                                    View Details
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StudentProjects;
