import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Wrench, Gauge, Car, Battery, Settings } from 'lucide-react';

const services = [
    {
        icon: <Droplets size={40} />,
        title: "Oil Change",
        description: "Premium oil replacement to keep your engine running smoothly and efficiently."
    },
    {
        icon: <Wrench size={40} />,
        title: "General Service",
        description: "Comprehensive periodic maintenance checks for all vehicle makes and models."
    },
    {
        icon: <Settings size={40} />,
        title: "Engine Repair",
        description: "Expert diagnostics and repair solutions for complex engine issues."
    },
    {
        icon: <Gauge size={40} />,
        title: "Diagnostics",
        description: "Advanced computer diagnostics to identify and fix hidden problems accurately."
    },
    {
        icon: <Car size={40} />,
        title: "Mechanical Repair",
        description: "Complete suspension, brake, and transmission repair services."
    },
    {
        icon: <Battery size={40} />,
        title: "Battery Service",
        description: "Battery testing, replacement and electrical system troubleshooting."
    }
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-gray-50 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-brand-orange font-bold tracking-wider text-sm uppercase mb-2 block">Our Services</span>
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">World Class Car Services</h2>
                    <p className="text-gray-600">
                        We provide a wide range of repair and maintenance services for all car brands.
                        Drag the cards to interact!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            drag
                            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                            dragElastic={0.1}
                            whileHover={{ y: -10, scale: 1.02 }}
                            whileTap={{ cursor: "grabbing" }}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 relative group cursor-grab active:cursor-grabbing overflow-hidden"
                        >
                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/0 to-brand-blue/0 group-hover:from-brand-blue/5 group-hover:to-transparent transition-all duration-500" />
                            <div className="absolute top-0 left-0 w-1 h-full bg-brand-orange transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-gray-50 text-brand-blue flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300 shadow-sm">
                                    {service.icon}
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-blue transition-colors">
                                    {service.title}
                                </h3>

                                <p className="text-gray-500 leading-relaxed mb-6">
                                    {service.description}
                                </p>

                                <div className="flex items-center text-brand-orange font-medium text-sm group-hover:translate-x-2 transition-transform">
                                    <span>Read More</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
