import Image from "next/image";

const companies = [
    { name: "Go Tek", src: "/Go tek-01 1.svg", width: 330, height: 120 },
    { name: "Polaris", src: "/polaris.svg", width: 480, height: 85 },
    { name: "Conex", src: "/Conex.svg", width: 300, height: 133 },
];

export function GroupCompanies() {
    return (
        <section className="w-full bg-white py-24 flex flex-col items-center justify-center gap-12">
            {/* Heading */}
            <h2 className="font-host-grotesk font-semibold text-[24px] leading-[32px] text-center text-[#414241]" style={{ fontFamily: 'Host Grotesk' }}>
                Group Companies
            </h2>

            {/* Logos Row */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-[78px] flex-wrap px-4">
                {companies.map((company) => (
                    <div key={company.name} className="relative flex items-center justify-center">
                        <Image
                            src={company.src}
                            alt={company.name}
                            width={company.width}
                            height={company.height}
                            className="object-contain h-auto"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
