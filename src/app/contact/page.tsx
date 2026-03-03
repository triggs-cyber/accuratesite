import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { businessDetails } from "@/config/business";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact & GPS Location | Book Your Service",
    description: "Connect with Accurate Auto Repair in Missoula. Get directions to our Momont Rd facility, call our fleet hotline, or send a service request online.",
};

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            <main className="flex-grow">
                {/* Contact Hero */}
                <section className="relative py-20 bg-bg-dark text-white overflow-hidden">
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="max-w-3xl">
                            <div className="flex items-center gap-4 text-primary-red font-black uppercase tracking-widest text-sm mb-6">
                                <div className="w-12 h-[2px] bg-primary-red" />
                                Get In Touch
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic mb-6 leading-none">
                                CONTACT <span className="text-primary-red">ACCURATE AUTO.</span>
                            </h1>
                            <p className="text-xl text-accent-neutral font-medium max-w-2xl leading-relaxed">
                                Expert support for your commercial fleet or individual vehicle. We're here to keep Missoula moving safely and efficiently.
                            </p>
                        </div>
                    </div>
                    {/* Subtle background detail */}
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-red/5 to-transparent pointer-events-none" />
                </section>

                <section className="py-24 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col lg:flex-row gap-20">

                            {/* Contact Form Side */}
                            <div className="lg:w-3/5">
                                <div className="bg-bg-light p-10 md:p-16 rounded-sm shadow-2xl border-t-8 border-primary-red">
                                    <h2 className="text-3xl font-black uppercase tracking-tighter italic mb-10 text-bg-dark">SEND A MESSAGE</h2>

                                    <form className="space-y-8" action="#" method="POST">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-xs font-black uppercase tracking-widest text-bg-dark/60" htmlFor="name">Full Name</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    placeholder="Your Name"
                                                    className="w-full bg-white border border-accent-neutral/30 p-4 focus:border-primary-red focus:outline-none transition-colors font-medium text-bg-dark"
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black uppercase tracking-widest text-bg-dark/60" htmlFor="email">Email Address</label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    placeholder="services@accurateautorepairs.net"
                                                    className="w-full bg-white border border-accent-neutral/30 p-4 focus:border-primary-red focus:outline-none transition-colors font-medium text-bg-dark"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-xs font-black uppercase tracking-widest text-bg-dark/60" htmlFor="phone">Phone Number</label>
                                                <input
                                                    type="tel"
                                                    id="phone"
                                                    name="phone"
                                                    placeholder="(406) XXX-XXXX"
                                                    className="w-full bg-white border border-accent-neutral/30 p-4 focus:border-primary-red focus:outline-none transition-colors font-medium text-bg-dark"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black uppercase tracking-widest text-bg-dark/60" htmlFor="service">Service Type</label>
                                                <select
                                                    id="service"
                                                    name="service"
                                                    className="w-full bg-white border border-accent-neutral/30 p-4 focus:border-primary-red focus:outline-none transition-colors font-medium text-bg-dark appearance-none cursor-pointer"
                                                >
                                                    <option value="fleet">Commercial Fleet Maintenance</option>
                                                    <option value="diagnostics">Precision Diagnostics</option>
                                                    <option value="general">General Auto Repair</option>
                                                    <option value="other">Other Inquiry</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-bg-dark/60" htmlFor="message">How can we help you?</label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                rows={6}
                                                placeholder="Please describe your vehicle or fleet needs..."
                                                className="w-full bg-white border border-accent-neutral/30 p-4 focus:border-primary-red focus:outline-none transition-colors font-medium text-bg-dark resize-none"
                                                required
                                            ></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full md:w-auto bg-bg-dark text-white px-12 py-5 font-black uppercase tracking-[0.2em] hover:bg-primary-red transition-all shadow-xl group flex items-center justify-center gap-4"
                                        >
                                            SEND FORM
                                            <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </button>
                                        <p className="text-[10px] text-bg-dark/40 font-bold uppercase tracking-widest text-center mt-6">Secure fleet transmission. Your data is handled with precision.</p>
                                    </form>
                                </div>
                            </div>

                            {/* Contact Info Side */}
                            <div className="lg:w-2/5 space-y-16">
                                <div className="space-y-8">
                                    <h3 className="text-2xl font-black uppercase tracking-tighter italic border-b-2 border-primary-red inline-block pb-2 text-bg-dark">FIND OUR SHOP</h3>

                                    <div className="flex gap-6 items-start group">
                                        <div className="bg-bg-dark/5 backdrop-blur-xl border border-bg-dark/5 p-4 rounded-sm group-hover:bg-primary-red transition-colors duration-500 shadow-sm group-hover:shadow-xl">
                                            <svg className="w-6 h-6 text-primary-red group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <span className="text-xs font-black uppercase tracking-widest text-bg-dark/40 block mb-1">LOCATION</span>
                                            <p className="text-lg font-bold text-bg-dark leading-tight">{businessDetails.address}</p>
                                            <a href={businessDetails.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-primary-red text-sm font-black uppercase tracking-widest mt-2 inline-block hover:underline">Get Directions</a>
                                        </div>
                                    </div>

                                    <div className="flex gap-6 items-start group">
                                        <div className="bg-bg-dark/5 backdrop-blur-xl border border-bg-dark/5 p-4 rounded-sm group-hover:bg-primary-red transition-colors duration-500 shadow-sm group-hover:shadow-xl">
                                            <svg className="w-6 h-6 text-primary-red group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <span className="text-xs font-black uppercase tracking-widest text-bg-dark/40 block mb-1">PHONE</span>
                                            <p className="text-xl font-black text-bg-dark">{businessDetails.phone}</p>
                                            <span className="text-xs text-primary-red font-bold uppercase tracking-tight">Priority Fleet Hotline</span>
                                        </div>
                                    </div>

                                    <div className="flex gap-6 items-start group">
                                        <div className="bg-bg-dark/5 backdrop-blur-xl border border-bg-dark/5 p-4 rounded-sm group-hover:bg-primary-red transition-colors duration-500 shadow-sm group-hover:shadow-xl">
                                            <svg className="w-6 h-6 text-primary-red group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <span className="text-xs font-black uppercase tracking-widest text-bg-dark/40 block mb-1">HOURS</span>
                                            <p className="text-lg font-bold text-bg-dark leading-tight">{businessDetails.hours}</p>
                                            <span className="text-xs text-bg-dark/60 font-medium">Saturday & Sunday: Closed</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Optional: Embedded Map Placeholder or Image */}
                                <div className="relative h-80 w-full grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl rounded-sm overflow-hidden border border-accent-neutral/30 group">
                                    <Image src="/images/about-facility.png" alt="Accurate Auto Missoula Location" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                                    <div className="absolute inset-0 bg-primary-blue/20 backdrop-brightness-75 group-hover:backdrop-brightness-100 transition-all duration-1000" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                    <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-lg border border-white/20 p-4 shadow-2xl">
                                        <p className="text-[10px] font-black text-white uppercase tracking-[0.3em] drop-shadow-lg">Missoula, Montana HQ</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Support Banner */}
                <section className="py-12 bg-primary-red text-white">
                    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                        <h3 className="text-2xl font-black uppercase tracking-widest italic">URGENT FLEET NEEDS?</h3>
                        <div className="flex items-center gap-8">
                            <p className="text-lg font-bold uppercase hidden md:block tracking-tight text-white/80 italic">WE GET YOU BACK ON THE ROAD FAST.</p>
                            <a href={`tel:${businessDetails.phone.replace(/\D/g, '')}`} className="bg-white text-primary-red px-8 py-3 rounded-sm font-black uppercase tracking-widest hover:bg-bg-dark hover:text-white transition-all shadow-xl">
                                CALL NOW
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
