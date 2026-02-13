"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastProps {
    message: string;
    duration?: number;
    onClose?: () => void;
}

export default function Toast({ message, duration = 5000, onClose }: ToastProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Small delay to allow animation to play on mount
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (duration > 0) {
            const timer = setTimeout(() => {
                setIsVisible(false);
                setTimeout(() => onClose?.(), 300); // Wait for exit animation
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [duration, onClose]);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(() => onClose?.(), 300);
    };



    return (
        <div
            className={cn(
                "fixed bottom-4 right-4 z-50 transform transition-all duration-300 ease-in-out",
                isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
            )}
        >
            <div className="bg-[#F5F5F0] border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-start gap-4 max-w-sm">
                <p className="font-mono text-xs uppercase tracking-wider text-black leading-relaxed">
                    {message}
                </p>
                <button
                    onClick={handleClose}
                    className="text-black/60 hover:text-black transition-colors"
                    aria-label="Close"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
