import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';

interface FeatureCardProps {
    title?: string;
    description?: string;
    variant: 'image' | 'text';
    imageSrc?: string; // Path to actual image
    overlayColor?: string; // Blue overlay color with opacity
    className?: string;
}

const FeatureCard = ({ title, description, variant, imageSrc, overlayColor, className }: FeatureCardProps) => {
    if (variant === 'image') {
        return (
            <div className={cn(
                "relative flex flex-col justify-end p-8 sm:p-12 overflow-hidden rounded-[20px] aspect-[628/405] bg-[#D2D2D2]",
                className
            )}>
                {/* Background Image */}
                {imageSrc && (
                    <Image
                        src={imageSrc}
                        alt={title || ''}
                        fill
                        className="object-cover"
                    />
                )}

                {/* Blue/Gray Overlay - matching rough.txt linear-gradient */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ backgroundColor: overlayColor || 'rgba(121, 141, 150, 0.8)' }}
                />

                <h3 className="relative z-10 font-host font-bold text-[32px] sm:text-[48px] leading-[100%] text-white max-w-lg">
                    {title}
                </h3>
            </div>
        );
    }

    return (
        <div className={cn(
            "flex flex-col justify-center p-8 sm:p-12 bg-[#EEEEEE] rounded-[24px] aspect-[628/405]",
            className
        )}>
            <p className="font-medium text-[18px] sm:text-[24px] leading-[120%] text-[#7E8F93] text-justify">
                {description}
            </p>
        </div>
    );
};

export const GridSection = () => {
    return (
        <section className="pt-32 bg-white">
            <Container>
                <div className="flex flex-col gap-16">

                    {/* Section Heading */}
                    <h2 className="font-forge font-normal text-[50px] md:text-[92px] leading-[0.74] text-[#414241] uppercase mb-8">
                        What We Solve For You
                    </h2>

                    <div className="flex flex-col gap-6" style={{ fontFamily: 'Host Grotesk' }
                    }>

                        {/* Row 1 */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <FeatureCard
                                variant="image"
                                title="Clear Pricing. No Surprises."
                                imageSrc="/image 594-grid-1.png"
                                overlayColor="rgba(121, 141, 150, 0.8)"
                            />
                            <FeatureCard
                                variant="text"
                                description="Every shipment is quoted transparently, with clear visibility into the vehicle type and route, inclusions such as fuel and tolls, and clearly defined terms for waiting time and handling. This keeps costs predictable and expectations aligned from the start."
                            />
                        </div>

                        {/* Row 2 */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <FeatureCard
                                variant="text"
                                description="GPS-enabled tracking across vehicles provides continuous visibility. Proactive status updates are shared at key milestones. A dedicated team monitors your cargo and intervenes promptly when required."
                            />
                            <FeatureCard
                                variant="image"
                                title="Real-Time Shipment Visibility"
                                imageSrc="/image 609-grid-2.png"
                                overlayColor="rgba(0, 0, 0, 0)"
                            />
                        </div>

                        {/* Row 3 */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <FeatureCard
                                variant="image"
                                title="Dedicated Support. Real Accountability."
                                imageSrc="/image 608-grid-3.png"
                                overlayColor="rgba(121, 141, 150, 0.8)"
                            />
                            <FeatureCard
                                variant="text"
                                description="Route planning is designed to minimise transit risk. It is supported by continuous monitoring and immediate escalation or rerouting when required."
                            />
                        </div>

                        {/* Row 4 (New) */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <FeatureCard
                                variant="text"
                                description="GPS-enabled tracking across vehicles provides continuous visibility. Proactive status updates are shared at key milestones. A dedicated team monitors your cargo and intervenes promptly when required."
                            />
                            <FeatureCard
                                variant="image"
                                title="On-Time Delivery with Proactive Management"
                                imageSrc="/Frame 2147239319-grid-4.png"
                                overlayColor="rgba(0, 0, 0, 0)"
                            />
                        </div>

                        {/* Row 5 (New) */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <FeatureCard
                                variant="image"
                                title="Dedicated Support. Real Accountability."
                                imageSrc="/image 591-grid-5.png"
                                overlayColor="rgba(121, 141, 150, 0.7)"
                            />
                            <FeatureCard
                                variant="text"
                                description="Every shipment is handled by a dedicated transportation coordinator. You have a single point of contact, fast responses during transit, and clear communication until delivery is confirmed."
                            />
                        </div>

                        {/* Row 6 (Was Row 4) */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <FeatureCard
                                variant="text"
                                description="We operate a reliable and flexible transportation fleet. Our own vehicles are combined with around 80 partner trailers. This provides wide coverage and scalable capacity across India. All fleet vehicles follow consistent service and monitoring standards. The fleet supports efficient inland transportation, flexibility across cargo sizes, and reliable execution under expert supervision."
                                className="lg:aspect-auto h-full"
                            />
                            <FeatureCard
                                variant="image"
                                title="Consistent Standards Across Our Fleet"
                                imageSrc="/Frame 2147239319-grid-6.png"
                                overlayColor="rgba(0, 0, 0, 0)"
                            />
                        </div>

                    </div>
                </div>
            </Container>
        </section>
    );
};
