"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, CheckCircle } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative w-full min-h-[95vh] pb-9 flex items-center bg-gray-900 overflow-hidden">
            {/* Background Image Overlay */}
            <div className="absolute inset-0 z-0 opacity-40">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent z-10" />
                {/* Placeholder for actual hero image - using a pattern for now */}
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2670')] bg-cover bg-center" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-medium mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                            </span>
                            India's #1 Hydraulic Machine Manufacturer
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                            Engineered for <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                                Performance & Durability
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
                            Premium Block Making Machines, Hydraulic Presses, and Construction Equipment built to last over 20 years. Trusted by 500+ clients across India.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <Button size="lg" variant="cta" className="text-base font-bold px-8">
                                Get Free Quote
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Link href="/products">
                            <Button size="lg" variant="outline" className="text-base font-medium px-8 bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white">
                                View Products
                            </Button>
                            </Link>
                            <Button size="lg" variant="ghost" className="text-base font-medium px-6 text-gray-300 hover:text-white hover:bg-white/5">
                                <PlayCircle className="mr-2 h-5 w-5 text-orange-500" />
                                Watch Demo
                            </Button>
                        </div>

                        {/* Trust Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-gray-800 pt-8">
                            <div>
                                <h4 className="text-3xl font-bold text-white mb-1">20+</h4>
                                <p className="text-sm text-gray-400">Years Experience</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-white mb-1">500+</h4>
                                <p className="text-sm text-gray-400">Happy Clients</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-white mb-1">ISO</h4>
                                <p className="text-sm text-gray-400">Certified Quality</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-white mb-1">24/7</h4>
                                <p className="text-sm text-gray-400">Expert Support</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
