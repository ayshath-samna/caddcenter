import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const Gallery = () => {
    useEffect(() => {
        document.title = "Gallery | CADD Centre 21 Years";
    }, []);
    const [selectedImage, setSelectedImage] = useState(null);

    const images = [
        { src: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80', category: 'Events' },
        { src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80', category: 'CADD Workshop' },
        { src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80', category: 'Training' },
        { src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80', category: 'Students' },
        { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80', category: 'Team' },
        { src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80', category: 'Workshop' },
    ];

    return (
        <div className="py-20 bg-gray-50 from-gray-50 to-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">Photo Gallery</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            layoutId={`img-${index}`}
                            onClick={() => setSelectedImage(index)}
                            className="group relative aspect-video bg-gray-200 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-shadow"
                        >
                            <img
                                src={img.src}
                                alt={img.category}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <ZoomIn className="text-white" size={32} />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
                                <p className="text-white font-medium">{img.category}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedImage !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
                        >
                            <X size={40} />
                        </button>
                        <motion.div className="relative w-full max-w-5xl aspect-video rounded-lg overflow-hidden" onClick={e => e.stopPropagation()}>
                            <img
                                src={images[selectedImage].src}
                                alt="Selected"
                                className="w-full h-full object-contain"
                            />
                            <div className="absolute bottom-4 left-4 bg-black/50 text-white px-4 py-2 rounded-full backdrop-blur-md">
                                {images[selectedImage].category}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Gallery;
