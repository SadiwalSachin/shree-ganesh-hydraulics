"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/app/components/ui/button";

const products = [
    {
        id: 1,
        name: "Automatic Paver Block Machine",
        image: "https://images.unsplash.com/photo-1616892606886-277708518a27?auto=format&fit=crop&q=80",
        description: "High capacity hydraulic press for interlocking paver blocks.",
    },
    {
        id: 2,
        name: "Fly Ash Brick Machine",
        image: "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80",
        description: "Eco-friendly brick making fully automatic plant.",
    },
    {
        id: 3,
        name: "Concrete Block Machine",
        image: "https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&q=80",
        description: "Heavy duty solid and hollow block making machine.",
    },
];

const FeaturedProducts = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <span className="text-orange-600 font-bold uppercase tracking-wider text-sm">
                        Our Best Sellers
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
                        Featured Machines
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Discover our range of high-performance hydraulic machines designed to boost your production efficiency.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
                        >
                            <div className="relative h-64 overflow-hidden bg-gray-200">
                                {/* Placeholder Image using generic industrial/construction images */}
                                <div className="absolute inset-0 bg-gray-300 animate-pulse" />
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                                    {product.name}
                                </h3>
                                <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                                    {product.description}
                                </p>
                                <Link href={`/products/${product.id}`}>
                                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                                    <Button size="icon" variant="outline" className="rounded-full hover:bg-orange-500 hover:text-white hover:border-orange-500">
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </div>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link href="/products">
                        <Button size="lg" variant="default" className="px-8">
                            View All Products
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
