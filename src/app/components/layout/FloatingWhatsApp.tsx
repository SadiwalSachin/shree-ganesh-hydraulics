"use client";

import { MessageCircle } from "lucide-react"; // Using MessageCircle as placeholder for WhatsApp

const FloatingWhatsApp = () => {
    return (
        <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 flex items-center justify-center group"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle className="md:h-8 md:w-8 h-4 w-4" strokeWidth={1.5} />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap group-hover:pl-2 font-medium">
                Chat with us
            </span>
        </a>
    );
};

export default FloatingWhatsApp;
