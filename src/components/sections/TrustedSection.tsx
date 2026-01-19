import { cn } from "@/lib/utils";

export function TrustedSection() {
    return (
        <section className="w-full bg-white py-24 overflow-hidden flex justify-center items-center">
            <div className="relative w-full max-w-[1440px] flex flex-col items-center gap-[32.76px]">

                {/* Top Faded Text Group */}
                <div className="w-full relative h-[65px] opacity-10 select-none overflow-visible flex justify-center items-center">
                    <span className="absolute whitespace-nowrap font-host-grotesk font-bold text-[93.5px] leading-[94px] bg-gradient-to-r from-[#E8F0FF] via-[#BAD0FF] to-[#EEF3FF] bg-clip-text text-transparent transform -translate-x-1/2 left-1/2" style={{ fontFamily: 'Host Grotesk' }}>
                        ISA owns the entire journey
                    </span>
                </div>

                {/* Main Center Text */}
                <div className="max-w-[1290px] px-4 text-center z-10">
                    <h2 className="font-host-grotesk font-bold text-[48px] md:text-[80px] lg:text-[93.5px] leading-[1.1] lg:leading-[94px] text-center bg-gradient-to-r from-[#F1F5FD] via-[#CCEAF2] to-[#F2F6FF] bg-clip-text text-transparent" style={{ fontFamily: 'Host Grotesk' }}>
                        ISA Logistics is trusted for transportation performance proven in real-world load conditions.
                    </h2>
                </div>

                {/* Bottom Faded Text Group */}
                <div className="w-full relative h-[65px] opacity-10 select-none overflow-visible flex justify-center items-center">
                    <span className="absolute whitespace-nowrap font-host-grotesk font-bold text-[93.5px] leading-[94px] bg-gradient-to-r from-[#E8F0FF] via-[#BAD0FF] to-[#EEF3FF] bg-clip-text text-transparent transform -translate-x-1/2 left-1/2" style={{ fontFamily: 'Host Grotesk' }}>
                        ISA owns the entire journey
                    </span>
                </div>

            </div>
        </section>
    );
}
