"use client";

import { motion } from "framer-motion";

const steps = [
    { id: "01", title: "Consultation", desc: "We understand your production requirements." },
    { id: "02", title: "Customization", desc: "Tailoring the machine to your specific needs." },
    { id: "03", title: "Manufacturing", desc: "Precision engineering with quality checks." },
    { id: "04", title: "Delivery & Setup", desc: "On-site installation and operator training." },
];

const HowItWorks = () => {
    return (
        <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">
                        Our Process
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-2">
                        How We Work
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                    {/* Connecting Line (Only desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-700 -z-10" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative bg-gray-900 md:bg-transparent"
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="h-24 w-24 bg-gray-800 rounded-full flex items-center justify-center border-4 border-gray-700 mb-6 relative z-10 font-bold text-3xl text-orange-500 shadow-xl">
                                    {step.id}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-gray-400 text-sm max-w-[200px]">{step.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
