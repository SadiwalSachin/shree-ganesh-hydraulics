"use client";

import { CheckCircle, Shield, Clock, Users, Award, Settings, Zap, Headphones } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
    { icon: Shield, title: "20+ Years Experience", desc: "Trusted expertise in hydraulic manufacturing." },
    { icon: CheckCircle, title: "ISO Certified", desc: "International quality standards maintained." },
    { icon: Clock, title: "On-Time Delivery", desc: "Commitment to project timelines." },
    { icon: Users, title: "500+ Happy Clients", desc: "Strong customer base across India." },
    { icon: Award, title: "Warranty Support", desc: "Comprehensive warranty on all machines." },
    { icon: Settings, title: "Low Maintenance", desc: "Engineered for durability and ease." },
    { icon: Zap, title: "Energy Efficient", desc: "Designed to consume less power." },
    { icon: Headphones, title: "Lifetime Support", desc: "24/7 technical assistance available." },
];

const WhyChooseUs = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <span className="text-orange-600 font-bold uppercase tracking-wider text-sm">
                        Why Partner With Us
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-2">
                        The SGH Advantage
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="p-6 rounded-xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300 border border-gray-100 group"
                        >
                            <div className="h-12 w-12 bg-blue-100 text-primary rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                                <benefit.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                            <p className="text-gray-600 text-sm">{benefit.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
