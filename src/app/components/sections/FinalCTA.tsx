"use client";

import { Button } from "@/app/components/ui/button";

const FinalCTA = () => {
    return (
        <section className="py-20 bg-primary text-white relative overflow-hidden">
            {/* Background Patterns */}
            <div className="absolute top-0 right-0 p-12 opacity-10">
                <div className="w-64 h-64 rounded-full border-8 border-white/20" />
            </div>
            <div className="absolute bottom-0 left-0 p-8 opacity-10">
                <div className="w-48 h-48 rounded-full border-8 border-white/20" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                    <div className="lg:w-1/2">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            Ready to Upgrade Your Manufacturing?
                        </h2>
                        <p className="text-xl text-blue-100 mb-8 max-w-lg">
                            Get a free quote for our high-performance machines. We provide custom solutions tailored to your production needs.
                        </p>
                        <ul className="space-y-2 mb-8 text-blue-100">
                            <li className="flex items-center gap-2">✓ Best Price Guarantee</li>
                            <li className="flex items-center gap-2">✓ Long-term Durability</li>
                            <li className="flex items-center gap-2">✓ Pan-India Service Network</li>
                        </ul>
                    </div>

                    <div className="lg:w-1/2 w-full bg-white text-gray-900 p-8 rounded-xl shadow-2xl max-w-md">
                        <h3 className="text-2xl font-bold mb-6 text-center">Request a Callback</h3>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                                <input type="text" className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500" placeholder="Enter your name" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input type="tel" className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500" placeholder="Enter phone number" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Interested In</label>
                                <select className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
                                    <option>Block Making Machine</option>
                                    <option>Paver Block Machine</option>
                                    <option>Hydraulic Press</option>
                                    <option>Concrete Mixer</option>
                                    <option>Other Accessories</option>
                                </select>
                            </div>
                            <Button type="submit" variant="cta" className="w-full py-6 text-lg">
                                Send Enquiry
                            </Button>
                            <p className="text-xs text-gray-500 text-center mt-4">
                                We respect your privacy. No spam.
                            </p>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
