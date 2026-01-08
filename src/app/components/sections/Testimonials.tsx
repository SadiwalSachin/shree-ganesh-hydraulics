"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Button } from "@/app/components/ui/button";

const testimonials = [
    {
        id: 1,
        name: "Rajesh Kumar",
        role: "Owner, RK Bricks",
        quote: "SGH machines have transformed our production capacity. The paver block machine runs flawlessly 12 hours a day. Highly recommended!",
        location: "Indore, MP"
    },
    {
        id: 2,
        name: "Amit Patel",
        role: "Director, Patel Construction",
        quote: "Very reliable hydraulic presses. The after-sales service is excellent, they helped us with installation and training.",
        location: "Ahmedabad, Gujarat"
    },
    {
        id: 3,
        name: "Suresh Reddy",
        role: "Reddy Infrastructure",
        quote: "Best quality machines in this price range. We have been using their machines for 5 years without major issues.",
        location: "Hyderabad, Telangana"
    }
];

const Testimonials = () => {
    const [current, setCurrent] = useState(0);

    const next = () => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="py-20 bg-gray-50 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <span className="text-orange-600 font-bold uppercase tracking-wider text-sm">
                        Client Success Stories
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-2">
                        What Our Clients Say
                    </h2>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    <div className="flex justify-center mb-8">
                        <Quote className="h-12 w-12 text-blue-100 rotate-180" />
                    </div>

                    <div className="relative overflow-hidden h-64 md:h-48">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                                className="absolute w-full text-center"
                            >
                                <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-6">
                                    "{testimonials[current].quote}"
                                </p>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">{testimonials[current].name}</h4>
                                    <p className="text-sm text-gray-500">{testimonials[current].role} - {testimonials[current].location}</p>
                                    <div className="flex justify-center gap-1 mt-2 text-yellow-400">
                                        {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Controls */}
                    <div className="flex justify-center gap-4 mt-8">
                        <Button variant="outline" size="icon" onClick={prev} className="rounded-full hover:bg-orange-500 hover:text-white hover:border-orange-500">
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={next} className="rounded-full hover:bg-orange-500 hover:text-white hover:border-orange-500">
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
