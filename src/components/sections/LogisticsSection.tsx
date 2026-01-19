import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils"; // Assuming utils exists, or I can use standard class strings

export function LogisticsSection() {
    return (
        <section className="w-full bg-white py-20 flex justify-center">
            <div className="relative w-full max-w-[1280px] h-auto lg:h-[340px] rounded-[20px] overflow-hidden flex flex-col lg:flex-row items-center justify-between px-8 py-12 lg:px-[74px] lg:py-0">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/logisitics-bg-2x.png"
                        alt="Logistics Background"
                        fill
                        className="object-cover"
                        quality={100}
                        priority
                    />
                </div>

                {/* Content Overlay */}
                <div className="relative z-20 w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-0">
                    {/* Left Text */}
                    <h2
                        className="font-forge text-[48px] md:text-[80px] lg:text-[128px] leading-[100%] lg:leading-[98px] text-[#414241] uppercase max-w-[900px] text-center lg:text-left"
                        style={{ fontFamily: 'var(--font-forge)' }}
                    >
                        Need a Reliable <br className="hidden lg:block" />
                        Logistics Partner?
                    </h2>

                    {/* Right Button */}
                    <Link
                        href="/contact"
                        className="bg-[#13264A] text-white rounded-[12px] w-[261px] h-[81px] flex items-center justify-center font-staatliches text-[24px] uppercase hover:bg-[#13264A]/90 transition-colors whitespace-nowrap"
                        style={{ fontFamily: 'var(--font-staatliches)' }}
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </section>
    );
}
