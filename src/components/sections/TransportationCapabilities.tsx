import Image from "next/image";
import { cn } from "@/lib/utils";

export function TransportationCapabilities() {
    return (
        <section className="w-full bg-white relative overflow-hidden py-32 pb-24">

            {/* Container - We use a flex layout but with specific absolute positioning feel for the plane */}
            <div className="w-full max-w-[1440px] mx-auto px-4 relative flex flex-col lg:flex-row">

                {/* Left Side: Airplane Image */}
                {/* "half is outside and overflow hidden" - We position it absolutely to the left */}
                <div className="absolute left-[-200px] md:left-[-300px] lg:left-[-800px] top-1/2 -translate-y-1/2 w-[800px] md:w-[1200px] lg:w-[1642px] h-[800px] md:h-[1200px] lg:h-[1642px] z-10 pointer-events-none">
                    <Image
                        src="/image 582.png"
                        alt="Airplane"
                        fill
                        className="object-contain"
                    />
                </div>

                {/* Right Side: Content */}
                {/* Spacer to push content right */}
                <div className="hidden lg:block w-[60%]" />

                <div className="w-full lg:w-[40%] flex flex-col z-20 pl-4 lg:pl-0 pt-20 lg:pt-0">
                    <div className="flex flex-col gap-12">

                        {/* Heading */}
                        <h2 className="font-bold text-[48px] leading-[1] text-[#656665]" style={{ fontFamily: 'Host Grotesk' }}>
                            Our<br />
                            Transportation<br />
                            Capabilities
                        </h2>

                        {/* List */}
                        <ul className="flex flex-col gap-6 text-[#656665] font-medium text-[20px] leading-[24px]" style={{ fontFamily: 'Host Grotesk' }}>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 w-1.5 h-1.5 bg-[#656665] rounded-full flex-shrink-0" />
                                Full Truck Load (FTL)
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 w-1.5 h-1.5 bg-[#656665] rounded-full flex-shrink-0" />
                                <span>Container transportation (port ↔ factory / warehouse)</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 w-1.5 h-1.5 bg-[#656665] rounded-full flex-shrink-0" />
                                Long-haul and regional distribution
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 w-1.5 h-1.5 bg-[#656665] rounded-full flex-shrink-0" />
                                Time-sensitive and high-value cargo
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 w-1.5 h-1.5 bg-[#656665] rounded-full flex-shrink-0" />
                                <span>Integration with CFS, freight forwarding, and contract logistics</span>
                            </li>
                        </ul>

                        {/* Buttons */}
                        <div className="flex flex-row items-center gap-4 mt-4">
                            <button className="flex justify-center items-center px-6 py-[8px] h-[48px] bg-[#13264A] rounded-[6px] text-white text-[16px] uppercase tracking-wide hover:bg-[#13264A]/90 transition-colors" style={{ fontFamily: 'var(--font-staatliches)' }}>
                                Explore Our Services
                            </button>
                            <button className="flex justify-center items-center px-6 py-[8px] h-[48px] bg-white rounded-[6px] text-[#13264A] text-[16px] uppercase tracking-wide hover:bg-gray-50 transition-colors" style={{ fontFamily: 'var(--font-staatliches)' }}>
                                Talk To Transportation Experts
                            </button>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
