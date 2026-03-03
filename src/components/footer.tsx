import { businessDetails } from "@/config/business";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-bg-dark text-white pt-16 pb-8 border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div className="space-y-4">
                        <div className="flex flex-col">
                            <span className="text-2xl font-black text-white uppercase tracking-tighter italic">
                                Accurate <span className="text-primary-red">Auto</span>
                            </span>
                            <span className="text-sm font-bold text-primary-red uppercase tracking-[0.2em] -mt-1">
                                Repair
                            </span>
                        </div>
                        <p className="text-accent-neutral text-sm leading-relaxed">
                            Professional automotive repair and maintenance services in Missoula, Montana. Reliable, honest, and accurate since 2022.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-3 text-accent-neutral text-sm font-medium">
                            <li><Link href="/services" className="hover:text-primary-red transition-colors">Our Services</Link></li>
                            <li><Link href="/about" className="hover:text-primary-red transition-colors">About Us</Link></li>
                            <li><Link href="/fleet" className="hover:text-primary-red transition-colors">Fleet Solutions</Link></li>
                            <li><Link href="/contact" className="hover:text-primary-red transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Business Hours</h3>
                        <ul className="space-y-3 text-accent-neutral text-sm font-medium">
                            <li className="flex justify-between">
                                <span>Mon - Fri</span>
                                <span className="text-white">8:00 AM - 5:00 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Saturday</span>
                                <span className="text-primary-red font-bold uppercase text-xs self-center">Closed</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sunday</span>
                                <span className="text-primary-red font-bold uppercase text-xs self-center">Closed</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Contact Info</h3>
                        <ul className="space-y-4 text-accent-neutral text-sm">
                            <li className="flex items-start gap-3">
                                <span className="text-primary-red font-bold text-lg leading-none">📍</span>
                                <a href={businessDetails.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                    {businessDetails.address}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-primary-red font-bold text-lg leading-none">📞</span>
                                <a href={`tel:${businessDetails.phone.replace(/\D/g, '')}`} className="text-lg font-bold text-white hover:text-primary-red transition-colors">
                                    {businessDetails.phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3 mt-4">
                                <span className="text-primary-red font-bold text-lg leading-none">✉️</span>
                                <a href={`mailto:${businessDetails.email}`} className="text-sm font-bold text-white break-all hover:text-primary-red transition-colors">
                                    {businessDetails.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 text-center">
                    <p className="text-accent-neutral text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium">
                        &copy; {new Date().getFullYear()} {businessDetails.name}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer >
    );
}
