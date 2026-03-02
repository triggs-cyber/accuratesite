import Link from "next/link";
import Image from "next/image";
import { businessDetails } from "@/config/business";

export function Header() {
    return (
        <header className="sticky top-0 z-[100] w-full pt-6 pointer-events-none">
            <div className="container mx-auto px-4 pointer-events-auto">
                {/* Tactical Command Bar */}
                <div className="bg-gradient-to-b from-[#1A2530] to-[#0A0F14] border border-white/10 rounded-2xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] overflow-hidden relative transition-all duration-500 hover:border-primary-red/30">
                    {/* Top Gloss Detail */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                    {/* Bottom Red 'Power' Line */}
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-primary-red shadow-[0_-5px_20px_rgba(139,30,45,0.4)]" />

                    <div className="flex flex-col lg:flex-row items-center justify-between px-3 md:px-6 py-4 lg:py-5 gap-4 md:gap-8">
                        {/* Brand Signature */}
                        <Link href="/" className="flex items-center gap-3 md:gap-5 group transition-transform hover:scale-[1.02] w-full lg:w-auto justify-center lg:justify-start flex-shrink-0">
                            <div className="relative p-1 bg-white/5 rounded-xl border border-white/10 group-hover:border-primary-red/50 transition-colors">
                                <Image
                                    src="/images/logo-final.png"
                                    alt="Accurate Auto"
                                    width={100}
                                    height={100}
                                    className="h-10 w-10 md:h-14 md:w-14 lg:h-18 lg:w-18 object-cover rounded-lg"
                                    priority
                                />
                            </div>
                            <div className="flex flex-col uppercase">
                                <span className="text-white font-black italic text-xl sm:text-2xl tracking-tighter leading-none">Accurate Auto</span>
                                <span className="text-primary-red font-black text-[9px] sm:text-[11px] tracking-widest sm:tracking-[0.3em] mt-1">Missoula's Elite Repair</span>
                            </div>
                        </Link>

                        {/* Navigation Command Center */}
                        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:gap-6 xl:gap-10 text-[9px] md:text-[11px] font-black uppercase tracking-wider sm:tracking-[0.4em] text-white/40">
                            {[
                                { name: "Home", href: "/" },
                                { name: "Services", href: "/services" },
                                { name: "About", href: "/about" },
                                { name: "Fleet", href: "/fleet" },
                                { name: "Contact", href: "/contact" }
                            ].map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="hover:text-white transition-all relative group py-1 md:py-2"
                                >
                                    {item.name}
                                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary-red scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                                </Link>
                            ))}
                        </nav>

                        {/* Urgent Dispatch Button */}
                        <div className="flex items-center w-full sm:w-auto mt-2 lg:mt-0">
                            <a
                                href={`tel:${businessDetails.phone.replace(/\D/g, '')}`}
                                className="bg-primary-red hover:bg-white text-white hover:text-primary-red px-5 py-3 md:px-8 md:py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-2xl group/call active:scale-95 w-full"
                            >
                                <svg className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover/call:rotate-12 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                                </svg>
                                <span className="font-black italic text-lg md:text-xl lg:text-2xl tracking-tighter whitespace-nowrap">
                                    {businessDetails.phone}
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
