import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { businessDetails } from "@/config/business";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Our Team | Missoula's Preferred Mechanic",
    description: "Learn about Accurate Auto Repair's commitment to precision, integrity, and commercial fleet excellence in Missoula, Montana.",
};

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            <main className="flex-grow">
                {/* About Hero Section */}
                <section className="relative py-24 md:py-40 bg-bg-dark text-white overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/about-facility.png"
                            alt="Accurate Auto Repair Facility"
                            fill
                            className="object-cover opacity-30 mix-blend-luminosity"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/80 via-bg-dark to-bg-dark" />
                    </div>

                    <div className="container mx-auto px-4 relative z-10 text-center">
                        <div className="inline-block bg-primary-red px-4 py-1 mb-6">
                            <span className="text-white text-xs md:text-sm font-black uppercase tracking-[0.4em]">Established for Excellence</span>
                        </div>
                        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter italic mb-8">
                            ABOUT <span className="text-primary-red">OUR TEAM</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-accent-neutral max-w-3xl mx-auto font-medium leading-relaxed">
                            Delivering precise, dependable service to Missoula businesses since day one.
                        </p>
                    </div>
                </section>

                {/* Core Story Section */}
                <section className="py-24 bg-white relative">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col lg:flex-row gap-16 items-center">
                            <div className="lg:w-1/2 space-y-8">
                                <div className="flex items-center gap-4 text-primary-red font-black uppercase tracking-widest text-sm">
                                    <div className="w-12 h-[2px] bg-primary-red" />
                                    Our Identity
                                </div>
                                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic leading-[0.9] text-bg-dark">
                                    YOUR TRUSTED <br />
                                    <span className="text-primary-red">FLEET PARTNER.</span>
                                </h2>
                                <div className="space-y-6 text-lg md:text-xl text-foreground/80 leading-relaxed font-medium">
                                    <p>
                                        Accurate Auto Repair is your trusted partner for commercial fleet maintenance and repair.
                                        Located at 5500 Momont Rd in Missoula, MT, we deliver precise and dependable service to keep your business moving.
                                    </p>
                                    <p>
                                        Our team of certified professionals is dedicated to providing comprehensive automotive solutions,
                                        ensuring your vehicles are back on the road safely and efficiently. We specialize in managing the unique demands of commercial accounts,
                                        offering a streamlined experience designed for your business's success.
                                    </p>
                                    <p className="border-l-4 border-primary-red pl-8 italic text-bg-dark font-bold">
                                        "Choose Accurate Auto Repair for reliability you can count on."
                                    </p>
                                </div>
                            </div>
                            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                                <div className="space-y-4">
                                    <div className="h-64 relative rounded-sm overflow-hidden shadow-xl border-t-4 border-primary-red">
                                        <Image src="/images/diagnostics.png" alt="Detail 1" fill className="object-cover" />
                                    </div>
                                    <div className="bg-bg-dark/80 backdrop-blur-xl border border-white/5 p-8 text-white rounded-sm shadow-xl relative overflow-hidden group">
                                        <div className="relative z-10">
                                            <span className="text-4xl font-black text-primary-red block mb-2">100%</span>
                                            <span className="text-xs uppercase font-bold tracking-widest text-accent-neutral">Fleet Accuracy</span>
                                        </div>
                                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary-red/10 rounded-full blur-2xl group-hover:bg-primary-red/20 transition-colors" />
                                    </div>
                                </div>
                                <div className="space-y-4 pt-12">
                                    <div className="bg-primary-red/80 backdrop-blur-xl border border-white/10 p-8 text-white rounded-sm shadow-xl relative overflow-hidden group">
                                        <div className="relative z-10">
                                            <span className="text-4xl font-black block mb-2">ASE</span>
                                            <span className="text-xs uppercase font-bold tracking-widest text-white/80">Certified Pros</span>
                                        </div>
                                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors" />
                                    </div>
                                    <div className="h-64 relative rounded-sm overflow-hidden shadow-xl border-b-4 border-bg-dark">
                                        <Image src="/images/mechanic.png" alt="Detail 2" fill className="object-cover" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="py-24 bg-bg-light">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {[
                                { title: "Precision", text: "We use the latest high-tech diagnostics to ensure every repair is accurate the first time." },
                                { title: "Efficiency", text: "Business doesn't wait. We streamline our processes to get your fleet back on the road fast." },
                                { title: "Integrity", text: "Honest communication and transparent commercial account management you can rely on." }
                            ].map((value, i) => (
                                <div key={i} className="group p-12 bg-white border-b-4 border-transparent hover:border-primary-red transition-all duration-500 shadow-sm hover:shadow-2xl">
                                    <h3 className="text-2xl font-black uppercase tracking-tighter italic mb-6 group-hover:text-primary-red transition-colors">{value.title}</h3>
                                    <p className="text-lg text-foreground/70 font-medium leading-relaxed">{value.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="py-24 bg-primary-blue text-white relative overflow-hidden">
                    <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic mb-10 max-w-3xl leading-tight">
                            Ready to Streamline Your <br />
                            <span className="text-primary-red">Commercial Fleet</span> Operations?
                        </h2>
                        <div className="flex flex-wrap justify-center gap-6">
                            <a
                                href={`tel:${businessDetails.phone.replace(/\D/g, '')}`}
                                className="bg-primary-red text-white px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-white hover:text-primary-red transition-all shadow-2xl"
                            >
                                Call Today: {businessDetails.phone}
                            </a>
                            <a
                                href="/contact"
                                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-white hover:text-bg-dark transition-all"
                            >
                                Get a Fleet Quote
                            </a>
                        </div>
                    </div>
                    {/* Background Detail */}
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent pointer-events-none" />
                </section>
            </main>

            <Footer />
        </div>
    );
}
