'use client'

import React, { useState, Suspense } from 'react'
import { Canvas, useLoader } from '@react-three/fiber'
import { OrbitControls, Stage, useGLTF, useFBX, Html, Center, Preload } from '@react-three/drei'
import { Box, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js'

interface Product3DViewerProps {
    modelUrl: string
    // Optional: override the type detection
    modelType?: 'glb' | 'gltf' | 'fbx' | 'obj' | 'stl'
}

const Model = ({ url, type }: { url: string; type: string }) => {
    let model = null

    // Helper to determine loader based on extension if type not explicit
    const extension = type || url.split('.').pop()?.toLowerCase()

    if (extension === 'glb' || extension === 'gltf') {
        const gltf = useGLTF(url)
        model = <primitive object={gltf.scene} />
    } else if (extension === 'fbx') {
        const fbx = useFBX(url)
        model = <primitive object={fbx} />
    } else if (extension === 'obj') {
        const obj = useLoader(OBJLoader, url)
        model = <primitive object={obj} />
    } else if (extension === 'stl') {
        const stl = useLoader(STLLoader, url)
        // STL loader returns a geometry, not a scene/group
        model = (
            <mesh geometry={stl}>
                <meshStandardMaterial color="#888888" />
            </mesh>
        )
    }

    return <Center>{model}</Center>
}

const Loader = () => {
    return (
        <Html center>
            <div className="flex flex-col items-center gap-2 text-white">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm font-medium">Loading 3D Model...</span>
            </div>
        </Html>
    )
}

const Product3DViewer: React.FC<Product3DViewerProps> = ({ modelUrl, modelType }) => {
    const [isOpen, setIsOpen] = useState(false)

    const extension = modelType || modelUrl.split('.').pop()?.toLowerCase() || 'unknown'
    const isSupported = ['glb', 'gltf', 'fbx', 'obj', 'stl'].includes(extension)

    if (!isSupported) {
        return null
    }

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-black text-white rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
                <Box className="w-5 h-5" />
                <span>View in 3D</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-5xl h-[80vh] aspect-video bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 shadow-2xl"
                        >
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 z-10 p-2 bg-gray-800/50 hover:bg-gray-700 text-white rounded-full transition-colors"
                                aria-label="Close 3D Viewer"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="w-full h-full cursor-move">
                                <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
                                    {/* Lights */}
                                    <ambientLight intensity={0.5} />
                                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

                                    <Suspense fallback={<Loader />}>
                                        <Stage environment="city" intensity={0.6}>
                                            <Model url={modelUrl} type={extension} />
                                        </Stage>
                                        <Preload all />
                                    </Suspense>

                                    <OrbitControls makeDefault autoRotate autoRotateSpeed={0.5} />
                                </Canvas>
                            </div>

                            <div className="absolute bottom-4 left-4 z-10 text-xs text-gray-500 bg-gray-900/50 px-2 py-1 rounded">
                                Left Click: Rotate • Right Click: Pan • Scroll: Zoom
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Product3DViewer
