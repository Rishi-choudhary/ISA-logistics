import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

export const Hero = () => {
    return (
        <div className="relative pt-32 pb-20 bg-white overflow-hidden">
            {/* Decorative vertical line matching the rough.txt Vector 8103, but placed appropriately if needed. 
          For now, keeping it clean as per screenshot. */}

            <Container>
                <div className="flex mt-12 flex-col lg:flex-row gap-12 lg:gap-20 items-start">

                    {/* Left Column: Tex Content */}
                    <div className="flex flex-col items-start gap-[62px] w-[50%]">

                        {/* Top section: Label + Heading */}
                        <div className="flex flex-col items-start gap-6">
                            {/* Label */}
                            <span className="font-host font-semibold text-base leading-[21px] text-[rgba(65,66,65,0.5)] tracking-normal">
                                Our Services
                            </span>

                            {/* Heading with 32px gap between lines */}
                            <h1 className="flex flex-col gap-8 font-forge font-normal text-[92px] leading-[68px] text-[#414241] uppercase w-full">
                                <span>Transportation</span>
                                <span>Services</span>
                            </h1>
                        </div>

                        {/* Description */}
                        <p className="font-host font-semibold text-base leading-[21px] text-[#414241] max-w-[414px]">
                            Most supply chains fail between dispatch and delivery. ISA Logistics strengthens this critical stretch with transportation services proven under real-world load conditions. Controlled fleets and real-time tracking ensure cargo moves on time, across India, without losing momentum.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-row items-center gap-4">
                            <Link
                                href="/services"
                                className={cn(
                                    "flex items-center justify-center px-16 h-12",
                                    "bg-[#13264A] rounded-[6px]",
                                    "uppercase font-staatliches text-base text-white tracking-wide",
                                    "hover:bg-[#1a3466] transition-colors"
                                )}
                            >
                                Explore Our Services
                            </Link>

                            <Link
                                href="/contact"
                                className={cn(
                                    "flex items-center justify-center px-6 h-12",
                                    "bg-white rounded-[6px]",
                                    "uppercase font-staatliches text-base text-[#13264A] tracking-wide",
                                    "hover:bg-gray-50 transition-colors"
                                )}
                            >
                                Talk To Transportation Experts
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: Hero Image */}
                    <div className="flex-none w-[50%]">
                        <div className="relative w-full aspect-[732/427] bg-[#FDFDFD] rounded-2xl overflow-hidden">
                            <Image
                                src="/hero-right.png"
                                alt="Transportation Services Illustration"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>

                </div>
            </Container>
        </div>
    );
};
