import React from 'react';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* ================= CONTACT INFO ================= */}
                    <div>
                        <span className="text-brand-orange font-bold tracking-wider text-sm uppercase mb-2 block">
                            Get In Touch
                        </span>

                        <h2 className="text-4xl font-bold text-gray-900 mb-8">
                            Visit Auto Galaxy Today
                        </h2>

                        <div className="space-y-8">

                            {/* Location */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-brand-blue shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Our Location</h4>
                                    <p className="text-gray-600 leading-relaxed">
                                        Near <strong>Ideal Health Solution</strong>,<br />
                                        Nashik – Aurangabad Road,<br />
                                        Panchavati, Nashik,<br />
                                        Maharashtra 422003
                                    </p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-brand-blue shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Phone Number</h4>
                                    <a
                                        href="tel:09747699063"
                                        className="text-gray-600 hover:text-brand-orange transition-colors"
                                    >
                                        097476 99063
                                    </a>
                                </div>
                            </div>

                            {/* Hours */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-brand-blue shrink-0">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Working Hours</h4>
                                    <p className="text-gray-600">
                                        Monday – Saturday: 9 AM – 6:30 PM
                                    </p>
                                    <p className="text-red-500 font-medium">Sunday Closed</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-12 flex flex-col sm:flex-row gap-4">
                            <a
                                href="https://wa.me/919747699063"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-bold transition-all hover:shadow-lg hover:shadow-green-500/30"
                            >
                                <MessageCircle size={20} />
                                WhatsApp Us
                            </a>

                            <a
                                href="tel:09747699063"
                                className="flex items-center justify-center gap-2 bg-brand-blue hover:bg-blue-800 text-white px-8 py-3 rounded-xl font-bold transition-all hover:shadow-lg hover:shadow-blue-900/30"
                            >
                                <Phone size={20} />
                                Call Now
                            </a>

                        </div>
                    </div>

                    {/* ================= GOOGLE MAP ================= */}
                    <div className="h-[400px] lg:h-auto rounded-2xl overflow-hidden shadow-2xl relative">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d754.051591611936!2d73.8267075!3d20.0043122!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb17ce7265dd%3A0x3e080e480b8595df!2sIdeal%20health%20solution!5e0!3m2!1sen!2sin!4v1707000000000"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Auto Galaxy Location"
                            className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
