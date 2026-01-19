import Image from "next/image";

const certifications = [
    { name: "Image 507", src: "/companies/image 507.svg" },
    { name: "Image 509", src: "/companies/image 509.svg" },
    { name: "Image 512", src: "/companies/image 512.svg" },
    { name: "Image 511", src: "/companies/image 511.svg" },
    { name: "Image 508", src: "/companies/image 508.svg" },
    { name: "Image 510", src: "/companies/image 510.svg" },
    { name: "Image 506", src: "/companies/image 506.svg" },
];

export function Certifications() {
    return (
        <section className="w-full bg-white pb-20 pt-20 overflow-hidden relative flex justify-center">
            {/* Container - Full Width of Content */}
            <div className="relative w-full max-w-[1440px] px-0 flex justify-center items-center">

                {/* Gradient Blur Left */}
                <div
                    className="absolute left-0 top-0 bottom-0 w-[150px] lg:w-[637px] bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none backdrop-blur-[4px]"
                    style={{ maskImage: 'linear-gradient(to right, black, transparent)', WebkitMaskImage: 'linear-gradient(to right, black, transparent)' }}
                />

                {/* Logos Container - Single Line, No Scroll, Spread out */}
                <div className="flex flex-row flex-nowrap items-center justify-between w-full px-4 lg:px-20 gap-2 lg:gap-[80px]">
                    {certifications.map((cert) => (
                        <div key={cert.name} className="relative w-full max-w-[80px] h-[50px] lg:max-w-[128px] lg:h-[83px] flex items-center justify-center">
                            <Image
                                src={cert.src}
                                alt={cert.name}
                                fill
                                className="object-contain"
                            />
                        </div>
                    ))}
                </div>

                {/* Gradient Blur Right */}
                <div
                    className="absolute right-0 top-0 bottom-0 w-[150px] lg:w-[637px] bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none backdrop-blur-[4px]"
                    style={{ maskImage: 'linear-gradient(to left, black, transparent)', WebkitMaskImage: 'linear-gradient(to left, black, transparent)' }}
                />
            </div>
        </section>
    );
}
