import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const images = [
    "/gallery/gallery-1.avif",
    "/gallery/gallery-2.jpg",
    "/gallery/gallery-3.avif",
    "/gallery/gallery-4.avif",
    "/gallery/gallery-5.avif",
    "/gallery/gallery-6.jpg",
];



const Gallery = () => {
    const containerRef = useRef(null);

    return (
        <section id="gallery" className="py-24 bg-gray-900 text-white relative overflow-hidden">
            <div className="container mx-auto px-4 mb-12">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                    <div>
                        <span className="text-brand-orange font-bold tracking-wider text-sm uppercase mb-2 block">Our Work</span>
                        <h2 className="text-4xl font-bold">Gallery</h2>
                    </div>
                    <p className="text-gray-400 max-w-md">
                        Take a look at our workshop and some of the premium cars we've had the pleasure of servicing.
                    </p>
                </div>
            </div>

            <div ref={containerRef} className="pl-4 md:pl-[max(1rem,calc((100vw-1280px)/2))] overflow-hidden cursor-grab active:cursor-grabbing">
                <motion.div
                    drag="x"
                    dragConstraints={{ right: 0, left: -2000 }} // Adjust based on content width
                    className="flex gap-6"
                >
                    {images.map((src, index) => (
                        <motion.div
                            key={index}
                            className="relative shrink-0 w-[80vw] md:w-[400px] h-[300px] rounded-xl overflow-hidden group"
                            whileHover={{ scale: 1.02 }}
                        >
                            <img src={src} alt={`Gallery ${index}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            <div className="container mx-auto px-4 mt-8 flex justify-center gap-2">
                <span className="text-xs text-gray-500 uppercase tracking-widest">Drag to explore</span>
            </div>
        </section>
    );
};

export default Gallery;
