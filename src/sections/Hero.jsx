import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Phone, ArrowRight, Wrench, Car, Cog } from 'lucide-react';

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image with Parallax */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40 z-10" />
                {/* Placeholder for Hero Image - utilizing a dark mechanic/garage gradient if image fails, or a real URL if we had one. 
            For now, using a high-quality Unsplash image as placeholder for 'Car Workshop' */}
                <img
                    src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1974&auto=format&fit=crop"
                    alt="Car Workshop Background"
                    className="w-full h-full object-cover"
                />
            </motion.div>

            {/* Floating Animated Icons */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 left-10 text-white/10"
                >
                    <Cog size={120} />
                </motion.div>
                <motion.div
                    animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/3 right-10 text-white/10"
                >
                    <Wrench size={100} />
                </motion.div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 relative z-20 pt-20">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1 bg-brand-orange/90 text-white text-sm font-bold tracking-wider rounded-full mb-4 shadow-lg shadow-orange-500/20">
                            PREMIUM AUTO CARE
                        </span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                            Expert Care for Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">Dream Machine</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
                            Auto Galaxy Multi Car Workshop provides professional multi-brand car service you can trust.
                            From routine maintenance to complex engine repairs, we treat every car like our own.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <button className="group relative bg-brand-orange text-white px-8 py-4 rounded-xl font-bold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-xl hover:shadow-orange-500/30">
                            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                            <span className="flex items-center gap-2">
                                <Calendar className="w-5 h-5" />
                                Book Appointment
                            </span>
                        </button>

                        <button className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:bg-white/20 hover:border-white/40">
                            <Phone className="w-5 h-5" />
                            <span>Call Now</span>
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="mt-12 flex items-center gap-8 text-white/60 text-sm font-medium"
                    >
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-brand-orange" />
                            <span>Multi-Brand Service</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-brand-orange" />
                            <span>Genuine Parts</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-brand-orange" />
                            <span>Expert Mechanics</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                style={{ opacity }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50 flex flex-col items-center gap-2 mix-blend-screen"
            >
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
