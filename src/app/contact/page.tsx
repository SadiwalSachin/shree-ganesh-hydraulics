"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/app/components/ui/button";

const ContactPage = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Hero */}
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
                    <p className="text-blue-100 max-w-xl mx-auto">
                        Get in touch with our expert team for quotes, technical support, or any other inquiries.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Get In Touch</h2>
                        <div className="space-y-8">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100"
                            >
                                <div className="bg-orange-100 p-3 rounded-full">
                                    <MapPin className="h-6 w-6 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">Our Factory</h3>
                                    <p className="text-gray-600">
                                        123, Industrial Area, Sector 3,<br />
                                        Pithampur, Indore, Madhya Pradesh - 454775
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100"
                            >
                                <div className="bg-orange-100 p-3 rounded-full">
                                    <Phone className="h-6 w-6 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">Phone</h3>
                                    <p className="text-gray-600 mb-2">
                                        <a href="tel:+919876543210" className="hover:text-primary underline">+91 98765 43210</a> (Sales)
                                    </p>
                                    <p className="text-gray-600">
                                        <a href="tel:+919876543211" className="hover:text-primary underline">+91 98765 43211</a> (Support)
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100"
                            >
                                <div className="bg-orange-100 p-3 rounded-full">
                                    <Mail className="h-6 w-6 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                                    <p className="text-gray-600 mb-2">
                                        <a href="mailto:sales@sghydraulics.com" className="hover:text-primary underline">sales@sghydraulics.com</a>
                                    </p>
                                    <p className="text-gray-600">
                                        <a href="mailto:info@sghydraulics.com" className="hover:text-primary underline">info@sghydraulics.com</a>
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                    <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-gray-50" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                    <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-gray-50" placeholder="Doe" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input type="email" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-gray-50" placeholder="john@example.com" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                <input type="tel" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-gray-50" placeholder="+91 98765 43210" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea rows={4} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-gray-50" placeholder="How can we help you?" />
                            </div>

                            <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-lg">
                                Send Message
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Map */}
                <div className="mt-20 h-96 w-full rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117925.21689697998!2d75.79055787034914!3d22.53123847849184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396259074d32f7e5%3A0xe12457816823c34f!2sPithampur%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1709730000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
