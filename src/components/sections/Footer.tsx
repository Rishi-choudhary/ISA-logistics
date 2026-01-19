import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { cn } from "@/lib/utils";

const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "X" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
];

const footerColumns = [
    {
        title: "Company",
        links: [
            { label: "About Us", href: "#" },
            { label: "Leadership", href: "#" },
            { label: "Careers", href: "#" },
            { label: "Newsroom", href: "#" },
            { label: "CSR & Sustainability", href: "#" },
        ],
    },
    {
        title: "Services",
        links: [
            { label: "CFS & ICD", href: "#" },
            { label: "Operations", href: "#" },
            { label: "Freight Forwarding", href: "#" },
            { label: "Transport & Distribution", href: "#" },
            { label: "Warehousing & Contract Logistics", href: "#" },
            { label: "Customs Clearance & EXIM Support", href: "#" },
            { label: "Value-Added Services", href: "#" },
        ],
    },
    {
        title: "Industries",
        links: [
            { label: "Automotive", href: "#" },
            { label: "Pharma", href: "#" },
            { label: "Retail", href: "#" },
            { label: "Chemicals", href: "#" },
            { label: "Electronics", href: "#" },
            { label: "E-commerce", href: "#" },
            { label: "Manufacturing", href: "#" },
        ],
    },
    {
        title: "Support",
        links: [
            { label: "Track Shipment", href: "#" },
            { label: "FAQs", href: "#" },
            { label: "Contact Support", href: "#" },
            { label: "Downloads", href: "#" },
        ],
    },
];

export function Footer() {
    return (
        <footer className="w-full font-host-grotesk bg-[#F3F8FF] py-20 relative mt-auto" style={{ fontFamily: 'Host Grotesk' }}>
            <div className="mx-auto max-w-[1280px] px-6 md:px-0 flex flex-col gap-16">
                {/* Top Section */}
                <div className="flex flex-col xl:flex-row items-start justify-between gap-16 xl:gap-0">
                    {/* Left Column: Brand & Newsletter */}
                    <div className="flex flex-col gap-8 max-w-[480px] flex-shrink-0">
                        {/* Logo Placeholder */}
                        <div className="w-[195px] h-[103px] bg-white rounded-xl flex items-center justify-center shadow-sm relative">
                            <Image
                                src="/LOGO.png"
                                alt="ISA Logistics"
                                width={83}
                                height={61}
                                className="object-contain"
                            />
                        </div>

                        {/* Address / Description */}
                        <div className="flex flex-col gap-1 font-host-grotesk text-[#1F2937] text-[14px] leading-[160%] font-semibold" style={{ fontFamily: 'Host Grotesk' }}>
                            <p>Corporate Office</p>
                            <p className="font-normal text-[#6B7280]">ISA Logistics Pvt. Ltd.</p>
                            <p className="font-normal text-[#6B7280]">(Insert official address)</p>
                            <p className="font-normal text-[#6B7280]">Phone: +91-XXXXXXX</p>
                            <p className="font-normal text-[#6B7280]">Email: info@isalogistics.in</p>
                        </div>

                        {/* Social Links - Side by Side Layout */}
                        <div className="flex flex-row items-start gap-4 mt-2">
                            {/* 'Follow Us' Label */}
                            <h3 className="font-host-grotesk font-semibold text-[16px] leading-[150%] text-black min-w-[80px] pt-[8px]" style={{ fontFamily: 'Host Grotesk' }}>
                                Follow Us
                            </h3>

                            {/* Icons Stack */}
                            <div className="flex flex-col gap-3">
                                {socialLinks.map((social) => (
                                    <Link
                                        key={social.label}
                                        href={social.href}
                                        className="flex items-center gap-3 text-black hover:text-gray-700 transition-colors group"
                                    >
                                        <div className="w-5 h-5 flex items-center justify-center">
                                            <social.icon size={18} strokeWidth={1.5} />
                                        </div>
                                        <span className="font-host-grotesk font-normal text-[14px] leading-[150%]" style={{ fontFamily: 'Host Grotesk' }}>
                                            {social.label}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Navigation Links */}
                    <div className="flex flex-row flex-wrap gap-x-10 gap-y-10 items-start justify-start xl:justify-end">
                        {footerColumns.map((column) => (
                            <div key={column.title} className="flex flex-col gap-6 w-[138px]">
                                <h3 className="font-host-grotesk font-bold text-[16px] leading-[150%] text-black" style={{ fontFamily: 'Host Grotesk' }}>
                                    {column.title}
                                </h3>
                                <ul className="flex flex-col gap-3">
                                    {column.links.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className="font-host-grotesk font-normal text-[14px] leading-[180%] text-[#374151] hover:text-black hover:underline block"
                                                style={{ fontFamily: 'Host Grotesk' }}
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <div className="w-full h-[1px] bg-black opacity-100" />

                {/* Bottom Section: Credits */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-black">
                    <p className="font-roboto font-normal text-[14px] leading-[150%]">
                        © 2025. All rights reserved.
                    </p>
                    <div className="flex flex-row gap-6">
                        <Link
                            href="#"
                            className="font-roboto font-normal text-[14px] leading-[150%] underline"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            href="#"
                            className="font-roboto font-normal text-[14px] leading-[150%] underline"
                        >
                            Terms of Service
                        </Link>
                        <Link
                            href="#"
                            className="font-roboto font-normal text-[14px] leading-[150%] underline"
                        >
                            Cookies Settings
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
