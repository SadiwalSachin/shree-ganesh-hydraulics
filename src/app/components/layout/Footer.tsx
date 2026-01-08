import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="h-8 w-8 bg-orange-600 rounded-md flex items-center justify-center text-white font-bold">
                                S
                            </div>
                            <span className="text-xl font-bold text-white">
                                Shree Ganesh Hydraulics
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed mb-6 text-gray-400">
                            Leading manufacturer of high-quality hydraulic machines, block making machines, and construction equipment since 2005. Committed to innovation and durability.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-orange-500 transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="hover:text-orange-500 transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="hover:text-orange-500 transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="hover:text-orange-500 transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/" className="hover:text-orange-500 transition-colors">Home</Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-orange-500 transition-colors">About Us</Link>
                            </li>
                            <li>
                                <Link href="/products" className="hover:text-orange-500 transition-colors">Our Products</Link>
                            </li>
                            <li>
                                <Link href="/resources" className="hover:text-orange-500 transition-colors">Downloads</Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-orange-500 transition-colors">Contact Us</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Our Products</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/products/block-making" className="hover:text-orange-500 transition-colors">Block Making Machines</Link>
                            </li>
                            <li>
                                <Link href="/products/paver-block" className="hover:text-orange-500 transition-colors">Paver Block Machines</Link>
                            </li>
                            <li>
                                <Link href="/products/hydraulic-press" className="hover:text-orange-500 transition-colors">Hydraulic Press</Link>
                            </li>
                            <li>
                                <Link href="/products/concrete-mixer" className="hover:text-orange-500 transition-colors">Concrete Mixers</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                                <span>
                                    123, Industrial Area, Sector 3, <br />
                                    Pithampur, Indore, Madhya Pradesh - 454775
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-orange-500 shrink-0" />
                                <a href="mailto:info@sghydraulics.com" className="hover:text-white transition-colors">
                                    info@sghydraulics.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} Shree Ganesh Hydraulics. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-gray-300">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
