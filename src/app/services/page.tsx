import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { businessDetails } from "@/config/business";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Expert Auto Services & Fleet Maintenance",
    description: "Accurate Auto Repair offers full-scale precision diagnostics, engine repair, and specialized fleet maintenance in Missoula, MT.",
};

const services = [
    {
        category: "Diagnostic & Inspection",
        items: [
            { name: "Quality Inspections", desc: "Comprehensive 50-point safety and performance checks for individual and fleet vehicles." },
            { name: "Computer Diagnostics", desc: "Advanced ECU scanning and electrical troubleshooting using modern dealership-grade tools." }
        ]
    },
    {
        category: "Maintenance & Care",
        items: [
            { name: "Vehicle Maintenance", desc: "Routine oil changes, fluid flushes, and filter replacements to maximize longevity." },
            { name: "Tire Services", desc: "Professional tire rotation, precision balancing, and full-set replacements for all sizes." },
            { name: "Wheel Alignment", desc: "Laser-guided alignment to ensure safety, steering precision, and even tire wear." }
        ]
    },
    {
        category: "Mechanical & Systems",
        items: [
            { name: "Suspension & Steering", desc: "Full replacement of shocks, struts, ball joints, and power steering components." },
            { name: "Battery & Charging", desc: "Complete testing and replacement of batteries, alternators, and charging circuits." },
            { name: "HVAC Service", desc: "Full heating and air conditioning repair, recharge, and specialized leak detection." }
        ]
    },
    {
        category: "Drivetrain & Heavy Repair",
        items: [
            { name: "Transmission Service", desc: "Complete transmission flushes, specialized repairs, and full unit replacements." },
            { name: "Engine Replacements", desc: "Expert extraction and installation of gasoline engines with precision tuning." },
            { name: "Drivetrain & Exhaust", desc: "CV axle replacement, differential service, and full exhaust system fabrication." }
        ]
    }
];

export default function ServicesPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            <main className="flex-grow">
                {/* Services Hero - Light Theme Rhythm */}
                <section className="relative py-24 md:py-40 bg-white/40 text-bg-dark overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/fleet-hero.png"
                            alt="Accurate Auto Service Center"
                            fill
                            className="object-cover opacity-20 grayscale scale-110"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/80 to-white" />
                    </div>

                    <div className="container mx-auto px-4 relative z-10">
                        <div className="max-w-4xl">
                            <div className="inline-flex items-center gap-3 bg-primary-blue/5 backdrop-blur-xl border border-primary-blue/10 px-6 py-2 rounded-full mb-8 shadow-sm">
                                <span className="w-2 h-2 bg-primary-red rounded-full animate-pulse" />
                                <span className="text-primary-blue text-xs font-black uppercase tracking-[0.4em]">One-Stop Fleet Solution</span>
                            </div>
                            <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter italic mb-8 leading-[0.85] drop-shadow-sm">
                                FULL SCALE <br />
                                <span className="text-primary-red">PRECISION</span> <br />
                                SERVICES.
                            </h1>
                            <p className="text-xl md:text-2xl text-foreground/70 max-w-2xl font-medium leading-relaxed border-l-4 border-primary-red pl-8 py-2">
                                Commercial fleet or individual unit—Accurate Auto delivers the same high-tier precision
                                across every mechanical system we touch.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Detailed Services Grid - Balanced Alternating Sections */}
                <section className="relative overflow-hidden">
                    {services.map((group, idx) => {
                        const isLight = idx % 2 !== 0; // Alternate: 0 (Dark), 1 (Light), 2 (Dark), 3 (Light)

                        return (
                            <div key={idx} className={`py-24 relative ${isLight ? 'bg-[#F8FAFC]' : 'bg-[#141B24]'}`}>
                                {/* Atmospheric Background Elements (Only for dark sections) */}
                                {!isLight && (
                                    <>
                                        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-red/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2" />
                                        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary-blue/5 rounded-full blur-[150px] pointer-events-none translate-y-1/2" />
                                    </>
                                )}

                                <div className="container mx-auto px-4 relative z-10">
                                    <div className="space-y-12">
                                        {/* Group Header */}
                                        <div className={`border-l-8 ${isLight ? 'border-primary-blue' : 'border-primary-red'} pl-8 group`}>
                                            <span className={`${isLight ? 'text-primary-blue/60' : 'text-primary-red/60'} text-xs font-black uppercase tracking-[0.4em] mb-2 block`}>Phase 0{idx + 1}</span>
                                            <h2 className={`text-4xl md:text-5xl font-black uppercase tracking-tighter italic ${isLight ? 'text-bg-dark' : 'text-white'} leading-none`}>
                                                {group.category}
                                            </h2>
                                        </div>

                                        {/* Flexible Grid */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {group.items.map((service, sIdx) => (
                                                <div
                                                    key={sIdx}
                                                    className={`p-8 md:p-10 rounded-sm shadow-2xl transition-all duration-500 group relative overflow-hidden flex flex-col justify-between h-full min-h-[240px] ${isLight
                                                        ? 'bg-white border border-accent-neutral/10 hover:border-primary-blue/30 hover:shadow-lg'
                                                        : 'bg-white/5 backdrop-blur-xl border border-white/5 hover:bg-white/[0.08] hover:border-primary-red/40'
                                                        }`}
                                                >
                                                    <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 ${isLight ? 'bg-primary-blue/10' : 'bg-primary-red/10'}`} />

                                                    <div className="relative z-10">
                                                        <h3 className={`text-xl font-black uppercase tracking-tighter italic mb-3 transition-colors duration-300 ${isLight ? 'text-bg-dark group-hover:text-primary-blue' : 'text-white group-hover:text-primary-red'
                                                            }`}>
                                                            {service.name}
                                                        </h3>
                                                        <p className={`text-sm font-medium leading-relaxed mb-6 ${isLight ? 'text-foreground/70' : 'text-accent-neutral/60'}`}>
                                                            {service.desc}
                                                        </p>
                                                    </div>

                                                    <div className={`flex items-center justify-between relative z-10 pt-4 border-t transition-colors ${isLight ? 'border-bg-dark/5 group-hover:border-primary-blue/20' : 'border-white/5 group-hover:border-primary-red/20'
                                                        }`}>
                                                        <div className="flex items-center gap-3">
                                                            <div className={`w-2 h-2 rounded-full ${isLight ? 'bg-primary-blue' : 'bg-primary-red'}`} />
                                                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] font-sans ${isLight ? 'text-bg-dark/30 group-hover:text-primary-blue' : 'text-white/30 group-hover:text-primary-red'}`}>
                                                                PRECISION OPS
                                                            </span>
                                                        </div>
                                                        <svg className={`w-5 h-5 group-hover:translate-x-1 transition-all ${isLight ? 'text-bg-dark/10 group-hover:text-primary-blue' : 'text-white/10 group-hover:text-primary-red'
                                                            }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                        </svg>
                                                    </div>
                                                </div>
                                            ))}

                                            {/* Design Filler */}
                                            {group.items.length === 2 && (
                                                <div className={`hidden lg:flex border border-dashed p-10 rounded-sm items-center justify-center opacity-40 ${isLight ? 'bg-primary-blue/5 border-primary-blue/20' : 'bg-primary-red/5 border-white/5'
                                                    }`}>
                                                    <div className="text-center">
                                                        <span className={`text-[10px] font-black uppercase tracking-[0.3em] block mb-2 font-sans ${isLight ? 'text-primary-blue' : 'text-white/50'}`}>Specials Center</span>
                                                        <div className={`w-12 h-[1px] mx-auto ${isLight ? 'bg-primary-blue/20' : 'bg-white/20'}`} />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </section>

                {/* Fleet Specialty Section */}
                <section className="py-24 bg-bg-dark text-white overflow-hidden relative">
                    <div className="container mx-auto px-4 flex flex-col items-center text-center">
                        <div className="max-w-3xl">
                            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic mb-10 leading-tight">
                                MISSING SOMETHING? <br />
                                <span className="text-primary-red">WE HANDLE CUSTOM FLEET SPECS.</span>
                            </h2>
                            <p className="text-xl text-accent-neutral mb-12 font-medium leading-relaxed italic">
                                "From specialized drivetrain swaps to complex HVAC troubleshooting, our ASE-certified professionals have the equipment and the expertise to handle your specific vehicle needs."
                            </p>
                            <div className="flex flex-wrap justify-center gap-8">
                                <a href="/contact" className="bg-primary-red text-white px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-white hover:text-primary-red transition-all shadow-2xl">
                                    Request a Quote
                                </a>
                                <a href={`tel:${businessDetails.phone.replace(/\D/g, '')}`} className="bg-white/5 backdrop-blur-md border border-white/20 text-white px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-white hover:text-bg-dark transition-all">
                                    Call Now: {businessDetails.phone}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary-red/10 rounded-full blur-[120px] pointer-events-none" />
                </section>
            </main>

            <Footer />
        </div>
    );
}
