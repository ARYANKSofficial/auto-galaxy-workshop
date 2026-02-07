import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
    return (
        <section id="about-us" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-brand-blue/10 mix-blend-overlay z-10" />
                            <img
                                src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=2070&auto=format&fit=crop"
                                alt="Mechanic working on car"
                                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        {/* Decoration Element */}
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-gray-50 rounded-2xl -z-10" />
                        <div className="absolute -top-10 -left-10 w-48 h-48 bg-brand-orange/5 rounded-full -z-10 blur-3xl" />

                        {/* Experience Badge */}
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, type: "spring" }}
                            className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border-l-4 border-brand-orange"
                        >
                            <div className="flex flex-col items-center">
                                <span className="text-4xl font-bold text-brand-blue">10+</span>
                                <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Years Experience</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2"
                    >
                        <span className="text-brand-orange font-bold tracking-wider text-sm uppercase mb-2 block">About Auto Galaxy</span>
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            We Are Key To Your <br />
                            <span className="text-brand-blue">Car's Health</span>
                        </h2>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            Auto Galaxy Multi Car Workshop is your one-stop solution for all automotive needs.
                            With a team of certified mechanics and state-of-the-art diagnostic tools, we ensure
                            your vehicle gets the premium care it deserves. We specialize in servicing all brands
                            with transparency and efficiency.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                            {[
                                "Professional & Certified Mechanics",
                                "Advanced Diagnostic Technology",
                                "Genuine Spare Parts",
                                "Affordable & Transparent Pricing",
                                "Timely Delivery Assurance",
                                "24/7 Breakdown Support"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle2 className="text-brand-orange shrink-0" size={20} />
                                    <span className="text-gray-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        <button className="text-brand-blue font-bold border-b-2 border-brand-blue hover:text-brand-orange hover:border-brand-orange transition-colors pb-1">
                            Learn More About Us
                        </button>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
