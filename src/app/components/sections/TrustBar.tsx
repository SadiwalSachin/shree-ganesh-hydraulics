"use client";

import { motion } from "framer-motion";
import { Hammer, HardHat, Truck, Wrench } from "lucide-react";

const TrustBar = () => {
    const features = [
        { icon: Hammer, text: "Heavy Duty Build" },
        { icon: Wrench, text: "Low Maintenance" },
        { icon: Truck, text: "Pan-India Delivery" },
        { icon: HardHat, text: "On-site Installation" },
    ];

    return (
        <section className="bg-orange-600 text-white py-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-wrap justify-between items-center gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3"
                        >
                            <div className="p-2 bg-white/20 rounded-full">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <span className="font-bold text-lg">{feature.text}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustBar;
