import React from 'react';
import { motion } from 'framer-motion';
import { Users, Wrench, ShieldCheck, Banknote, Smile } from 'lucide-react';

const features = [
    {
        icon: <Users size={32} />,
        title: "Experienced Mechanics",
        description: "Our certified experts have years of experience handling all types of vehicles."
    },
    {
        icon: <Wrench size={32} />,
        title: "Multi Brand Service",
        description: "Specialized equipment and knowledge to service cars from all major manufacturers."
    },
    {
        icon: <ShieldCheck size={32} />,
        title: "Quality Spare Parts",
        description: "We use only genuine and high-quality OEM parts to ensure longevity."
    },
    {
        icon: <Banknote size={32} />,
        title: "Transparent Pricing",
        description: "No hidden costs. We provide detailed estimates before starting any work."
    },
    {
        icon: <Smile size={32} />,
        title: "Customer Satisfaction",
        description: "We prioritize your satisfaction with a warranty on our workmanship."
    }
];

const WhyUs = () => {
    return (
        <section id="why-us" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4">

                <div className="text-center mb-16">
                    <span className="text-brand-orange font-bold tracking-wider text-sm uppercase mb-2 block">Why Choose Us</span>
                    <h2 className="text-4xl font-bold text-gray-900">The Auto Galaxy Advantage</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                        >
                            <div className="w-14 h-14 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}

                    {/* CTA Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-brand-blue to-blue-900 rounded-2xl p-8 text-white flex flex-col justify-center items-center text-center shadow-2xl"
                    >
                        <h3 className="text-2xl font-bold mb-4">Ready to experience the best?</h3>
                        <p className="text-blue-100 mb-6">Book your appointment today and give your car the care it deserves.</p>
                        <button className="bg-brand-orange hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg">
                            Book Now
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
