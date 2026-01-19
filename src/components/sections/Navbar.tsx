'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

const navItems = [
    { label: 'Home', href: '/', active: false },
    { label: 'About us', href: '/about', active: false },
    { label: 'Services', href: '/services', active: true },
    { label: 'Industries', href: '/industries', active: false },
    { label: 'Careers', href: '/careers', active: false },
    { label: 'News', href: '/news', active: false },
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 pt-6 px-4">
            <div
                className={cn(
                    "relative mx-auto flex flex-row items-center justify-between px-3 md:px-6",
                    "w-full max-w-[1400px] h-[82px]",
                    "rounded-[10px] transition-all duration-300",
                    isScrolled
                        ? "bg-white/20 backdrop-blur-[5.34px] border border-white/30 shadow-lg"
                        : "bg-white border border-[#E5E7EB] shadow-sm"
                )}
                style={isScrolled ? {
                    background: 'linear-gradient(154.15deg, rgba(255, 255, 255, 0.2) 8.21%, rgba(255, 255, 255, 0.12) 53.6%, rgba(255, 255, 255, 0.2) 102.77%)',
                } : undefined}
            >
                {/* Logo Section */}
                <div className="flex-none flex items-center justify-center w-[95px] h-[50px] bg-white rounded-[6px]">
                    <Link href="/" className="relative w-[40px] h-[30px] block">
                        <Image
                            src="/LOGO.png"
                            alt="LSA Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </Link>
                </div>

                {/* Centered Nav Menu Items */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex flex-row items-center justify-center h-[58px]">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={cn(
                                "flex items-center justify-center px-4 py-2", // Padding from rough.txt
                                "uppercase font-staatliches text-[16px] tracking-[0.02em] transition-colors whitespace-nowrap",
                                item.active ? "text-[#414241]" : "text-[#9B9E9E] hover:text-[#414241]"
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                {/* Action Button Section */}
                <div className="flex-none flex flex-row items-center gap-2">
                    {/* 'Log In' is not in the latest rough.txt but was in earlier designs. 
               The screenshot only shows 'Contact Us'. Frame 48 in rough.txt has two items? 
               Wait, rough.txt Frame 48 has TWO nav menu items. One is "Contact Us".
               The other seems empty or is just 'Nav Menu Item' width 92px.
               Looking at screenshot, there is ONLY Contact Us. I will stick to screenshot for content, rough.txt for style.
           */}
                    <Link
                        href="/contact"
                        className={cn(
                            "flex items-center justify-center px-6 h-[50px] min-w-[107px]", // Matches Frame 48 button
                            "bg-[#13264A] rounded-[6px]",
                            "uppercase font-staatliches text-[14px] leading-[120%] tracking-wider text-white",
                            "hover:bg-[#1a3466] transition-colors"
                        )}
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </nav>
    );
};
