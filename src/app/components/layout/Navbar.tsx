"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Search } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import logo from "./../../../../assets/main-logo.png"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "About Us", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full transition-all duration-300",
                scrolled
                    ? "bg-white/90 backdrop-blur-md shadow-md border-b border-gray-200"
                    : "bg-white border-b border-transparent py-0"
            )}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between h-17 md:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image src={logo} alt="Shree Ganesh Hydraulics" className="rounded-md md:h-30 md:30 h-30 w-30" />
                        <div className="flex flex-col">
                            <span className="md:text-xl font-bold text-primary leading-none">
                                Shree Ganesh
                            </span>
                            <span className="text-sm font-medium text-orange-600 leading-none">
                                Hydraulics
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary",
                                    pathname === link.href
                                        ? "text-primary font-bold"
                                        : "text-gray-600"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <Button variant="cta" size="sm">
                            Get Free Quote
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-gray-600"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-200 shadow-lg absolute w-full left-0 top-20 animate-in slide-in-from-top-5">
                    <div className="flex flex-col p-4 space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "text-base font-medium p-2 rounded-md hover:bg-gray-100",
                                    pathname === link.href ? "text-primary bg-blue-50" : "text-gray-700"
                                )}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="h-px bg-gray-200 my-2" />
                        <Button className="w-full" variant="cta">
                            Get Free Quote
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
