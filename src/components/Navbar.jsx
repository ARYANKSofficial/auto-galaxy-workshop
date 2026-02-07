import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Why Us', href: '#why-us' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white/90 backdrop-blur-md shadow-md py-3'
                    : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center transform -skew-x-12">
                        <span className="text-white font-bold text-xl skew-x-12">AG</span>
                    </div>
                    <div className={`flex flex-col leading-tight ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                        <span className="font-bold text-xl tracking-tight">AUTO GALAXY</span>
                        <span className="text-xs font-medium tracking-widest opacity-80">MULTI CAR WORKSHOP</span>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-medium transition-colors hover:text-brand-orange ${isScrolled ? 'text-gray-700' : 'text-white/90'
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="tel:+919747699063"
                        className="flex items-center gap-2 bg-brand-blue text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-blue-800 transition-colors shadow-lg shadow-brand-blue/30"
                    >
                        <Phone size={16} />
                        <span>Call Now</span>
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-brand-orange"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} className={!isScrolled && "text-white"} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-800 font-medium py-2 border-b border-gray-50 hover:text-brand-orange"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="flex flex-col gap-3 mt-2">
                                <a
                                    href="tel:+919747699063"
                                    className="flex justify-center items-center gap-2 bg-brand-blue text-white px-5 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors"
                                >
                                    <Phone size={18} />
                                    <span>Call Now</span>
                                </a>
                                <button className="flex justify-center items-center gap-2 bg-brand-orange text-white px-5 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors">
                                    <Calendar size={18} />
                                    <span>Book Appointment</span>
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
