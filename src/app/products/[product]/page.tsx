'use client'

import React, { use } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, ShieldCheck, Zap, Settings, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/app/components/ui/button'
import ProductCarousel from '@/components/ProductCarousel'
import Product3DViewer from '@/components/Product3DViewer'
// 3D Models are served from the public/models directory
const concreteMixture = '/models/concrete-mixture.glb'

// Mock Data for demonstration
const productsData: Record<string, any> = {
    '1': {
        name: 'Automatic Paver Block Machine',
        category: 'Paver Block',
        images: [
            'https://images.unsplash.com/photo-1616892606886-277708518a27?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80',
        ],
        modelUrl: concreteMixture,
        specs: [
            { label: 'Production Capacity', value: '2000 Strokes/Hour' },
            { label: 'Power Consumption', value: '15 HP' },
            { label: 'Machine Weight', value: '3.5 Tons' },
            { label: 'Operation', value: 'Fully Automatic PLC' },
        ],
        description: 'Our Automatic Paver Block Machine is engineered for high performance and durability. It features a robust hydraulic system and a user-friendly PLC interface for precise control over the production process. Ideal for large-scale manufacturing of high-quality pavior blocks.',
        features: [
            'Heavy-duty structure for vibration resistance',
            'Advanced hydraulic power pack',
            'Precision mould alignment',
            'Low maintenance requirements'
        ]
    },
    // Default fallback for other IDs
    'default': {
        name: 'Industrial Hydraulic Machine',
        category: 'General Machinery',
        images: [
            'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&q=80',
        ],
        modelUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
        specs: [
            { label: 'Capacity', value: 'Variable' },
            { label: 'Power', value: '10-20 HP' },
            { label: 'Weight', value: '2.8 Tons' },
        ],
        description: 'A versatile industrial machine designed for efficiency and reliability in various construction applications.',
        features: ['High efficiency', 'Durable components', 'Easy operation']
    }
}

export default function ProductPage({ params }: { params: Promise<{ product: string }> }) {
    const resolvedParams = use(params)
    const productId = resolvedParams.product
    const product = productsData[productId] || productsData['default']

    return (
        <div className="bg-white min-h-screen">
            {/* Navigation Breadcrumb */}
            <div className="bg-gray-50 border-b">
                <div className="container mx-auto px-4 py-4 flex items-center gap-2 text-xs md:text-sm text-gray-600">
                    <Link href="/products" className="hover:text-primary transition-colors flex items-center gap-1">
                        <ArrowLeft className="w-4 h-4" /> Back to Products
                    </Link>
                    <ChevronRight className="w-4 h-4 opacity-30" />
                    <span className="text-gray-400">{product.category}</span>
                    <ChevronRight className="w-4 h-4 opacity-30" />
                    <span className="font-medium text-gray-900">{product.name}</span>
                </div>
            </div>

            <main className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Left Column: Media */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <ProductCarousel images={product.images} />

                        <div className="flex justify-center pt-4">
                            <Product3DViewer modelUrl={product.modelUrl} />
                        </div>
                    </motion.div>

                    {/* Right Column: Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <div>
                            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-wider uppercase mb-3">
                                {product.category}
                            </span>
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                                {product.name}
                            </h1>
                        </div>

                        <p className="text-lg text-gray-600 leading-relaxed">
                            {product.description}
                        </p>

                        {/* Specifications Grid */}
                        <div className="grid grid-cols-2 gap-4 border-y border-gray-100 py-8">
                            {product.specs.map((spec: any, idx: number) => (
                                <div key={idx} className="flex flex-col">
                                    <span className="text-xs text-gray-400 uppercase font-semibold">{spec.label}</span>
                                    <span className="text-base font-medium text-gray-900">{spec.value}</span>
                                </div>
                            ))}
                        </div>

                        {/* Key Features */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-gray-900">Key Features</h3>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {product.features.map((feature: string, idx: number) => (
                                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                                            <ShieldCheck className="w-3 h-3 text-green-600" />
                                        </div>
                                        <span className="text-sm font-medium">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <Button size="lg" className="flex-1 bg-primary py-2 hover:bg-primary/90 text-white shadow-xl shadow-primary/20">
                                Inquire for Price
                            </Button>
                            <Button size="lg" variant="outline" className="flex-1 py-2 border-gray-200 flex gap-2">
                                <Settings className="w-5 h-5" />
                                Download Brochure
                            </Button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 pt-6 text-center">
                            <div className="space-y-1">
                                <div className="mx-auto w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                                    <ShieldCheck className="w-6 h-6 text-blue-600" />
                                </div>
                                <span className="text-[10px] font-bold uppercase text-gray-400 block">Warranty</span>
                                <span className="text-xs font-semibold text-gray-700">1 Year Parts</span>
                            </div>
                            <div className="space-y-1">
                                <div className="mx-auto w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                                    <Zap className="w-6 h-6 text-orange-600" />
                                </div>
                                <span className="text-[10px] font-bold uppercase text-gray-400 block">Support</span>
                                <span className="text-xs font-semibold text-gray-700">24/7 Tech</span>
                            </div>
                            <div className="space-y-1">
                                <div className="mx-auto w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                                    <Settings className="w-6 h-6 text-purple-600" />
                                </div>
                                <span className="text-[10px] font-bold uppercase text-gray-400 block">Service</span>
                                <span className="text-xs font-semibold text-gray-700">On-site Repair</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    )
}
