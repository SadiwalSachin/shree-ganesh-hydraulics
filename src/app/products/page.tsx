"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, Search } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const categories = ["All Machines", "Block Making", "Paver Block", "Hydraulic Press", "Concrete Mixers", "Accessories"];

const productsList = [
    {
        id: 1,
        name: "Automatic Paver Block Machine",
        category: "Paver Block",
        image: "https://images.unsplash.com/photo-1616892606886-277708518a27?auto=format&fit=crop&q=80",
        spec: "2000 Strokes/Hour"
    },
    {
        id: 2,
        name: "Fly Ash Brick Machine",
        category: "Block Making",
        image: "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80",
        spec: "1000 Bricks/Hour"
    },
    {
        id: 3,
        name: "Concrete Block Machine",
        category: "Block Making",
        image: "https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&q=80",
        spec: "Heavy Duty"
    },
    {
        id: 4,
        name: "Hydraulic Press 100T",
        category: "Hydraulic Press",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80",
        spec: "100 Ton Pressure"
    },
    {
        id: 5,
        name: "Pan Mixer 500KG",
        category: "Concrete Mixers",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80",
        spec: "500 KG Capacity"
    },
    {
        id: 6,
        name: "Vibrating Table",
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1535732820275-9ffd998cac22?auto=format&fit=crop&q=80",
        spec: "3000 RPM"
    }
];

const ProductsPage = () => {
    const [selectedCategory, setSelectedCategory] = useState("All Machines");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredProducts = productsList.filter(product => {
        const matchesCategory = selectedCategory === "All Machines" || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header */}
            <section className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl font-bold mb-4">Our Products</h1>
                    <p className="text-gray-400">Premium hydraulic machinery for construction and manufacturing.</p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar / Filters */}
                    <aside className="lg:w-1/4">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                            <div className="mb-6">
                                <div className="relative">
                                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search machines..."
                                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                    <Filter className="h-4 w-4" /> Categories
                                </h3>
                                {categories.map((category) => (
                                    <button
                                        key={category}
                                        onClick={() => setSelectedCategory(category)}
                                        className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${selectedCategory === category
                                            ? "bg-primary text-white font-medium"
                                            : "text-gray-600 hover:bg-gray-100"
                                            }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <main className="lg:w-3/4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <AnimatePresence mode="popLayout">
                                {filteredProducts.map((product) => (
                                    <motion.div
                                        key={product.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
                                    >
                                        <div className="relative h-48 bg-gray-200 group overflow-hidden">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                                                {product.category}
                                            </div>
                                        </div>
                                        <div className="p-4 flex-grow flex flex-col">
                                            <h3 className="font-bold text-gray-900 mb-1">{product.name}</h3>
                                            <p className="text-sm text-gray-500 mb-4">{product.spec}</p>
                                            <div className="mt-auto flex items-center justify-between">
                                                <Link href={`/products/${product.id}`}>
                                                    <Button size="sm" variant="outline" className="text-xs">View Details</Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="text-center py-20 text-gray-500">
                                No products found matching your criteria.
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;
