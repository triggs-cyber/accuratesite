import { businessDetails } from "@/config/business";
import Image from "next/image";

const fleetBenefits = [
    {
        title: "Priority Workflow",
        desc: "Your business depends on your fleet. We prioritize commercial vehicles to ensure they get back on the road immediately, rather than letting them sit behind minor retail repairs.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        )
    },
    {
        title: "Pick-up & Delivery",
        desc: "Don't waste your employees' valuable time (and your payroll) shuttling vehicles back and forth. We offer professional pick-up and drop-off services for your fleet.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m-8 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
        )
    },
    {
        title: "Fleet-First Leadership",
        desc: "Our leadership team has firsthand experience managing fleets. We understand the specific challenges, maintenance schedules, and the true cost of downtime.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        )
    },
    {
        title: "Collaborative Maintenance",
        desc: "We support your business by tailoring a maintenance guide for your specific operation, and never 'up-selling' you on unnecessary flushes.",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        )
    }
];

export default function FleetContent({ isModalOpen, setIsModalOpen, isSubmitted, handleSubmit }: any) {
    return (
        <main className="flex-grow">
            {/* Fleet Hero */}
            <section className="relative py-24 md:py-48 bg-bg-dark text-white overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/fleet-hero.png"
                        alt="Accurate Auto Fleet Solutions"
                        fill
                        className="object-cover opacity-30 mix-blend-overlay scale-105"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/80 to-transparent" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl">
                        <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-2 rounded-full mb-8 shadow-2xl">
                            <span className="w-2 h-2 bg-primary-red rounded-full animate-pulse" />
                            <span className="text-white text-xs font-black uppercase tracking-[0.4em]">Strategic Partnerships</span>
                        </div>
                        <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter italic mb-8 leading-[0.85] drop-shadow-2xl">
                            KEEPING <br />
                            <span className="text-primary-red">MISSOULA</span> <br />
                            IN MOTION.
                        </h1>
                        <p className="text-xl md:text-2xl text-accent-neutral max-w-2xl font-medium leading-relaxed border-l-4 border-primary-red pl-8 py-2 italic uppercase tracking-tight">
                            "When your vehicles are down, your revenue stops. We treat our business clients as strategic partners."
                        </p>
                    </div>
                </div>
            </section>

            {/* Why Partner Section - High Impact Cards */}
            <section className="py-32 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-24">
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic text-bg-dark mb-6">
                            WHY <span className="text-primary-red">PARTNER</span> WITH ACCURATE?
                        </h2>
                        <div className="w-24 h-2 bg-primary-red mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {fleetBenefits.map((benefit, idx) => (
                            <div key={idx} className="group p-12 bg-bg-light border border-accent-neutral/20 rounded-sm hover:border-primary-red/30 hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full">
                                {/* Custom background number label */}
                                <span className="absolute -right-8 -bottom-8 text-9xl font-black italic opacity-5 group-hover:opacity-10 transition-opacity select-none">0{idx + 1}</span>

                                <div className="flex flex-col items-start gap-8 relative z-10">
                                    <div className="p-4 bg-primary-red text-white rounded-sm shadow-xl group-hover:scale-110 transition-transform">
                                        {benefit.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black uppercase tracking-tighter italic text-bg-dark mb-4 group-hover:text-primary-red transition-colors">{benefit.title}</h3>
                                        <p className="text-foreground/70 text-lg leading-relaxed font-medium">
                                            {benefit.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Exclusive Pricing Section - High Contrast / Glassmorphism */}
            <section className="py-32 bg-[#141B24] relative overflow-hidden">
                {/* Massive Atmospheric Detail */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-primary-red/10 rounded-full blur-[180px] pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-10">
                                <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter italic text-white leading-[0.9]">
                                    THE BEST <br />
                                    <span className="text-primary-red">VALUE</span> <br />
                                    IN MISSOULA.
                                </h2>
                                <p className="text-xl text-accent-neutral max-w-lg leading-relaxed font-medium">
                                    "We are committed to helping local businesses thrive by offering the most competitive pricing in the region. Real value means zero downtime and expert repairs."
                                </p>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setIsModalOpen(true)}
                                        className="bg-primary-red text-white px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-white hover:text-primary-red transition-all shadow-2xl cursor-pointer"
                                    >
                                        Apply for Fleet Rate
                                    </button>
                                </div>
                            </div>

                            <div className="relative group p-[4px] rounded-sm overflow-hidden">
                                {/* Rotating Border Background - The "Animation" */}
                                <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#8B1E2D_0deg,#1F3C5A_180deg,#8B1E2D_360deg)] animate-spin-slow group-hover:opacity-0 transition-opacity duration-500" />

                                {/* Main Card Container with Color Flip */}
                                <div className="bg-[#0F1720] group-hover:bg-white group-hover:shadow-[0_0_80px_rgba(139,30,45,0.3)] transition-all duration-700 relative z-20 p-12 md:p-20 rounded-[1px] flex flex-col items-center text-center h-full">

                                    {/* Exclusive "Seal" Badge (Inverts too) */}
                                    <div className="absolute top-4 right-4 w-28 h-28 bg-primary-red/5 group-hover:bg-primary-red/10 border border-primary-red/20 rounded-full flex items-center justify-center rotate-12 group-hover:rotate-[-5deg] transition-all duration-700">
                                        <div className="w-20 h-20 border border-dashed border-primary-red/30 rounded-full flex items-center justify-center p-2">
                                            <span className="text-[7px] font-black text-primary-red uppercase text-center leading-tight tracking-[0.2em]">Partner<br />Elite</span>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-center relative z-10 w-full">
                                        {/* Tier Label (Stays Red) */}
                                        <div className="inline-flex items-center gap-2 px-5 py-2 bg-primary-red rounded-full mb-10 shadow-2xl group-hover:scale-110 transition-transform duration-500">
                                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white">Commercial Select</span>
                                        </div>

                                        {/* Price Display - Color Flip Inversion */}
                                        <div className="flex items-start justify-center gap-2 mb-10">
                                            <span className="text-4xl font-black text-white/30 group-hover:text-bg-dark/20 mt-6 transition-colors duration-500">$</span>
                                            <span className="text-[7rem] md:text-[8rem] font-black text-white group-hover:text-bg-dark leading-none tracking-tighter italic transition-colors duration-700">100</span>
                                            <span className="text-3xl font-black text-primary-red mt-auto pb-4">/HR</span>
                                        </div>

                                        <div className="w-full h-[1px] bg-white/10 group-hover:bg-bg-dark/5 mb-10 transition-colors" />

                                        <p className="text-accent-neutral group-hover:text-foreground text-sm md:text-base font-medium leading-relaxed max-w-[280px] transition-colors duration-700">
                                            "Locked-in precision rate for all registered Missoula commercial entities."
                                        </p>

                                        <div className="mt-12 flex items-center gap-3 py-3 px-6 bg-white/5 group-hover:bg-primary-red/5 rounded-sm border border-white/5 group-hover:border-primary-red/10 transition-all duration-700">
                                            <div className="w-2 h-2 bg-primary-red rounded-full group-hover:animate-ping" />
                                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 group-hover:text-primary-red/60 transition-colors">Guaranteed Priority</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section - Pick up & Delivery Focus */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-4 flex flex-col items-center">
                    <div className="max-w-3xl text-center space-y-12">
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic text-bg-dark leading-tight">
                            READY TO SCALE YOUR <br />
                            <span className="text-primary-red">FLEET PERFORMANCE?</span>
                        </h2>
                        <p className="text-xl text-foreground/70 font-medium leading-relaxed italic border-x-4 border-accent-neutral/20 px-12">
                            "Stop wasting your payroll shuttling vehicles back and forth. Let our professionals handle the logistics so your team stays focused on your business goals."
                        </p>
                        <div className="flex flex-wrap justify-center gap-6">
                            <a href={`tel:${businessDetails.phone.replace(/\D/g, '')}`} className="bg-bg-dark text-white px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-primary-red transition-all">
                                Call: {businessDetails.phone}
                            </a>
                            <a href="/about" className="bg-white border-2 border-bg-dark text-bg-dark px-12 py-5 rounded-sm font-black uppercase tracking-widest hover:bg-bg-dark hover:text-white transition-all">
                                Meet the Team
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Application Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-bg-dark/90 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />

                    <div className="bg-[#1A2530] border border-white/10 p-8 md:p-12 rounded-sm w-full max-w-2xl relative z-10 shadow-[0_50px_100px_rgba(0,0,0,0.5)] overflow-hidden">
                        {/* Dramatic Red Accent Line */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary-red" />

                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="mb-12">
                            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter italic text-white mb-4">
                                FLEET RATE <span className="text-primary-red">APPLICATION</span>
                            </h2>
                            <p className="text-accent-neutral/60 font-medium tracking-tight">Register your business for Missoula's most competitive shop rate.</p>
                        </div>

                        {isSubmitted ? (
                            <div className="py-20 text-center space-y-6 animate-in fade-in zoom-in duration-500">
                                <div className="w-20 h-20 bg-primary-red/10 rounded-full flex items-center justify-center mx-auto border border-primary-red/20">
                                    <svg className="w-10 h-10 text-primary-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-2">Application Received</h3>
                                    <p className="text-accent-neutral/60 font-medium">An account manager will contact you within 24 business hours.</p>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                                        <input required type="text" className="w-full bg-white/5 border border-white/10 px-4 py-4 rounded-sm text-white focus:outline-none focus:border-primary-red/50 transition-colors font-medium" placeholder="First Last" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Business Name</label>
                                        <input required type="text" className="w-full bg-white/5 border border-white/10 px-4 py-4 rounded-sm text-white focus:outline-none focus:border-primary-red/50 transition-colors font-medium" placeholder="Entity Name" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Business Email</label>
                                        <input required type="email" className="w-full bg-white/5 border border-white/10 px-4 py-4 rounded-sm text-white focus:outline-none focus:border-primary-red/50 transition-colors font-medium" placeholder="name@business.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Phone Number</label>
                                        <input required type="tel" className="w-full bg-white/5 border border-white/10 px-4 py-4 rounded-sm text-white focus:outline-none focus:border-primary-red/50 transition-colors font-medium" placeholder="(406) 000-0000" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Estimated Fleet Size</label>
                                    <select required className="w-full bg-white/5 border border-white/10 px-4 py-4 rounded-sm text-white focus:outline-none focus:border-primary-red/50 transition-colors font-medium appearance-none">
                                        <option value="" disabled selected className="bg-bg-dark">Select size...</option>
                                        <option value="1-5" className="bg-bg-dark">1-5 Vehicles</option>
                                        <option value="6-15" className="bg-bg-dark">6-15 Vehicles</option>
                                        <option value="16-50" className="bg-bg-dark">16-50 Vehicles</option>
                                        <option value="50+" className="bg-bg-dark">50+ Vehicles</option>
                                    </select>
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="w-full bg-primary-red text-white py-5 rounded-sm font-black uppercase tracking-widest hover:bg-white hover:text-primary-red transition-all shadow-xl"
                                    >
                                        Submit Application
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </main>
    );
}
