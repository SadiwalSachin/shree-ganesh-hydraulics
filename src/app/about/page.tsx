"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Users, Globe, Target } from "lucide-react";
import TrustBar from "@/app/components/sections/TrustBar";
import Testimonials from "@/app/components/sections/Testimonials";

const AboutPage = () => {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative py-20 bg-gray-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=80')] bg-cover bg-center" />
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Building the Foundation of <br />
                        <span className="text-orange-500">Modern Infrastructure</span>
                    </motion.h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Since 2005, Shree Ganesh Hydraulics has been a pioneer in manufacturing high-performance construction machinery in India.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="text-orange-600 font-bold uppercase tracking-wider text-sm">Our Story</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                                Engineering Excellence for Over Two Decades
                            </h2>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Shree Ganesh Hydraulics began with a simple mission: to provide Indian construction companies with world-class machinery at competitive prices. Over the years, we have expanded our portfolio to include fully automatic fly ash brick machines, paver block machines, and concrete mixers.
                            </p>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Today, we are proud to be one of Central India's leading manufacturers, exporting our technology to neighboring countries and serving over 500 satisfied clients.
                            </p>

                            <div className="grid grid-cols-2 gap-6 mt-8">
                                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-orange-500">
                                    <Target className="h-8 w-8 text-primary mb-2" />
                                    <h4 className="font-bold text-gray-900">Our Mission</h4>
                                    <p className="text-sm text-gray-600">To power global infrastructure with sustainable and efficient machinery.</p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
                                    <Globe className="h-8 w-8 text-primary mb-2" />
                                    <h4 className="font-bold text-gray-900">Our Vision</h4>
                                    <p className="text-sm text-gray-600">To become the most trusted name in hydraulic innovation worldwide.</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80"
                                alt="Factory Floor"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <TrustBar />

            {/* Stats */}
            <section className="py-20 bg-primary text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="p-6">
                            <div className="text-5xl font-bold text-orange-500 mb-2">20+</div>
                            <div className="text-gray-300">Years Experience</div>
                        </div>
                        <div className="p-6">
                            <div className="text-5xl font-bold text-orange-500 mb-2">500+</div>
                            <div className="text-gray-300">Projects Completed</div>
                        </div>
                        <div className="p-6">
                            <div className="text-5xl font-bold text-orange-500 mb-2">50+</div>
                            <div className="text-gray-300">Cities Covered</div>
                        </div>
                        <div className="p-6">
                            <div className="text-5xl font-bold text-orange-500 mb-2">100%</div>
                            <div className="text-gray-300">Quality Assured</div>
                        </div>
                    </div>
                </div>
            </section>

            <Testimonials />
        </div>
    );
};

export default AboutPage;
