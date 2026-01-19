"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export function Testimonials() {
    return (
        <section className="w-full bg-white py-24 flex flex-col items-center gap-[80px]">
            <style jsx>{`
                .scrollbar-hidden::-webkit-scrollbar {
                    display: none;
                }
            `}</style>

            {/* Layered Heading - Static */}
            <div className="relative w-full h-[250px] flex justify-center items-center flex-shrink-0 select-none">
                {/* Layer 1 (Back) */}
                <h2
                    className="absolute top-0 text-[120px] md:text-[200px] lg:text-[341px] leading-[0.8] font-normal text-transparent bg-gradient-to-r from-[#F6F6F6] via-[#E5E5E5] to-[#EFEFEF] bg-clip-text opacity-20"
                    style={{ fontFamily: 'var(--font-forge)' }}
                >
                    TESTIMONIALS
                </h2>
                {/* Layer 2 (Middle) */}
                <h2
                    className="absolute top-[52px] text-[80px] md:text-[120px] lg:text-[177px] leading-[0.8] font-normal text-transparent bg-gradient-to-r from-[#F6F6F6] via-[#E5E5E5] to-[#EFEFEF] bg-clip-text opacity-50"
                    style={{ fontFamily: 'var(--font-forge)' }}
                >
                    TESTIMONIALS
                </h2>
                {/* Layer 3 (Front) */}
                <h2
                    className="absolute top-[72px] text-[50px] md:text-[80px] lg:text-[113px] leading-[0.8] font-normal text-[#414241] opacity-80 z-10"
                    style={{ fontFamily: 'var(--font-forge)' }}
                >
                    TESTIMONIALS
                </h2>
            </div>

            {/* Cards Container - Side by Side with Dividers */}
            <div
                className="w-full overflow-x-auto scrollbar-hidden"
                style={{
                    scrollbarWidth: 'none', /* Firefox */
                    msOverflowStyle: 'none', /* IE and Edge */
                } as React.CSSProperties & { scrollbarWidth?: string; msOverflowStyle?: string }}
            >
                <div className="flex flex-row items-center justify-center gap-[60px] min-w-max px-4 pb-12 pt-4">

                    {/* Card 1: Samantha */}
                    <div className="flex flex-col md:flex-row items-center gap-[60px]">
                        {/* Image Stack */}
                        <div className="relative w-[340px] h-[380px] flex-shrink-0">
                            {/* Outer Border (Static) */}
                            <div className="absolute inset-0 border-[20px] border-[#C8DDFC]/10 rounded-[36px] z-10 pointer-events-none" />

                            {/* Inner Rotated Content Wrapper */}
                            <div
                                className="absolute top-[4.79px] left-[2.71px] w-[298.68px] h-[338.51px] rounded-[12px] bg-white overflow-hidden"
                                style={{
                                    transform: 'rotate(-4.23deg)',
                                    border: '19.9px solid rgba(200, 221, 252, 0.5)',
                                    filter: 'drop-shadow(0px 40px 30px rgba(204, 224, 255, 0.15)) drop-shadow(0px 20px 20px rgba(204, 224, 255, 0.2)) drop-shadow(0px 10px 15px rgba(204, 224, 255, 0.3))'
                                }}
                            >
                                <Image
                                    src="/image 513: GIRL.png"
                                    alt="Samantha"
                                    fill
                                    className="object-cover scale-110"
                                />
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="flex flex-col gap-6 max-w-[383px]">
                            <p className="font-medium text-[16px] leading-[24px] text-[#414241]" style={{ fontFamily: 'Host Grotesk' }}>
                                "ISA's commitment to quality and customer service is unmatched. They consistently go above and beyond to meet our logistics needs."
                            </p>
                            <div>
                                <h3 className="font-bold text-[24px] leading-[28px] text-[#265FB4]" style={{ fontFamily: 'Host Grotesk' }}>
                                    Samantha
                                </h3>
                                <p className="font-bold text-[12px] leading-[28px] text-[#265FB4] uppercase tracking-wider mt-2" style={{ fontFamily: 'Host Grotesk' }}>
                                    Logistics Director, Retail
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Vertical Divider 1 */}
                    <div className="h-[218.5px] border-l border-dashed border-black/20 flex-shrink-0" />

                    {/* Card 2: Christiana */}
                    <div className="flex flex-col md:flex-row items-center gap-[60px]">
                        {/* Image Stack */}
                        <div className="relative w-[340px] h-[380px] flex-shrink-0">
                            {/* Outer Border (Static) */}
                            <div className="absolute inset-0 border-[20px] border-[#C8DDFC]/10 rounded-[36px] z-10 pointer-events-none" />

                            {/* Inner Rotated Content Wrapper */}
                            <div
                                className="absolute top-[4.79px] left-[2.71px] w-[298.68px] h-[338.51px] rounded-[12px] bg-white overflow-hidden"
                                style={{
                                    transform: 'rotate(-4.23deg)',
                                    border: '19.9px solid rgba(200, 221, 252, 0.5)',
                                    filter: 'drop-shadow(0px 40px 30px rgba(204, 224, 255, 0.15)) drop-shadow(0px 20px 20px rgba(204, 224, 255, 0.2)) drop-shadow(0px 10px 15px rgba(204, 224, 255, 0.3))'
                                }}
                            >
                                <Image
                                    src="/image 513: GIRL.png"
                                    alt="Christiana"
                                    fill
                                    className="object-cover scale-110"
                                />
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="flex flex-col gap-6 max-w-[383px]">
                            <p className="font-medium text-[16px] leading-[24px] text-[#414241]" style={{ fontFamily: 'Host Grotesk' }}>
                                "ISA has been a dependable logistics partner for our export operations. Their documentation accuracy and delivery timelines are exceptional."
                            </p>
                            <div>
                                <h3 className="font-bold text-[24px] leading-[28px] text-[#265FB4]" style={{ fontFamily: 'Host Grotesk' }}>
                                    Christiana
                                </h3>
                                <p className="font-bold text-[12px] leading-[28px] text-[#265FB4] uppercase tracking-wider mt-2" style={{ fontFamily: 'Host Grotesk' }}>
                                    Supply Chain Head, Automotive
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Vertical Divider 2 */}
                    <div className="h-[218.5px] border-l border-dashed border-black/20 flex-shrink-0" />

                    {/* Card 3: Michael */}
                    <div className="flex flex-col md:flex-row items-center gap-[60px]">
                        {/* Image Stack */}
                        <div className="relative w-[340px] h-[380px] flex-shrink-0">
                            {/* Outer Border (Static) */}
                            <div className="absolute inset-0 border-[20px] border-[#C8DDFC]/10 rounded-[36px] z-10 pointer-events-none" />

                            {/* Inner Rotated Content Wrapper */}
                            <div
                                className="absolute top-[4.79px] left-[2.71px] w-[298.68px] h-[338.51px] rounded-[12px] bg-white overflow-hidden"
                                style={{
                                    transform: 'rotate(-4.23deg)',
                                    border: '19.9px solid rgba(200, 221, 252, 0.5)',
                                    filter: 'drop-shadow(0px 40px 30px rgba(204, 224, 255, 0.15)) drop-shadow(0px 20px 20px rgba(204, 224, 255, 0.2)) drop-shadow(0px 10px 15px rgba(204, 224, 255, 0.3))'
                                }}
                            >
                                <Image
                                    src="/boy.png"
                                    alt="Michael"
                                    fill
                                    className="object-cover scale-110"
                                />
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="flex flex-col gap-6 max-w-[383px]">
                            <p className="font-medium text-[16px] leading-[24px] text-[#414241]" style={{ fontFamily: 'Host Grotesk' }}>
                                "Our experience with ISA has transformed our shipping processes. Their proactive communication and innovative solutions have saved us time and costs."
                            </p>
                            <div>
                                <h3 className="font-bold text-[24px] leading-[28px] text-[#265FB4]" style={{ fontFamily: 'Host Grotesk' }}>
                                    Michael
                                </h3>
                                <p className="font-bold text-[12px] leading-[28px] text-[#265FB4] uppercase tracking-wider mt-2" style={{ fontFamily: 'Host Grotesk' }}>
                                    Operations Manager, Electronics
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
