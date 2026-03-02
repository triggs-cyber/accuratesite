import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { businessDetails } from "@/config/business";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        {/* Hero Section - Commercial Fleet Focused */}
        <section className="relative min-h-screen flex items-center overflow-hidden bg-bg-dark text-white pt-20">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/fleet-hero.png"
              alt="Accurate Auto Commercial Fleet Service"
              fill
              className="object-cover opacity-40 mix-blend-luminosity scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent" />
          </div>

          <div className="container mx-auto px-4 relative z-20">
            <div className="max-w-5xl relative">
              {/* Bespoke Glassmorphic Badge */}
              <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-8 py-3 rounded-full mb-12 shadow-2xl">
                <span className="w-2 h-2 bg-primary-red rounded-full animate-pulse" />
                <span className="text-white text-[10px] md:text-xs font-black uppercase tracking-[0.5em]">Missoula's Fleet Authority</span>
              </div>

              <h1 className="text-6xl md:text-[10rem] font-black uppercase tracking-tighter italic mb-12 leading-[0.9] drop-shadow-2xl">
                KEEP YOUR <br />
                <span className="text-primary-red">BUSINESS</span> <br />
                <span className="relative">
                  MOVING.
                  <span className="absolute -bottom-4 left-0 w-full h-3 bg-primary-red/20 blur-md" />
                </span>
              </h1>

              <p className="text-xl md:text-3xl text-accent-neutral mb-16 font-medium leading-relaxed max-w-3xl border-l-[6px] border-primary-red pl-12 backdrop-blur-sm bg-white/[0.03] py-8 pr-12 rounded-r-lg">
                Accurate Auto Repair is your trusted partner for precision commercial fleet maintenance.
                Keep your vehicles on the road safely and efficiently with Missoula's most dependable service team.
              </p>

              <div className="flex flex-wrap gap-8 items-center">
                <a
                  href={`tel:${businessDetails.phone.replace(/\D/g, '')}`}
                  className="bg-primary-red text-white px-12 py-6 rounded-sm font-black uppercase tracking-[0.2em] hover:bg-white hover:text-primary-red transition-all transform hover:-translate-y-2 shadow-[0_20px_50px_rgba(139,30,45,0.4)] flex items-center gap-4"
                >
                  <span className="text-lg">Call {businessDetails.phone}</span>
                </a>
                <a
                  href="#fleet"
                  className="bg-white/5 backdrop-blur-md text-white border border-white/20 px-12 py-6 rounded-sm font-black uppercase tracking-[0.2em] hover:bg-white hover:text-bg-dark transition-all shadow-xl"
                >
                  Fleet Solutions
                </a>
              </div>
            </div>
          </div>

          {/* Floating Glassmorphic Metric Cards */}
          <div className="hidden lg:block absolute bottom-20 right-20 space-y-4 z-20">
            <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-6 rounded-sm shadow-2xl transform hover:-translate-x-4 transition-transform duration-500">
              <span className="block text-4xl font-black text-primary-red italic">99.8%</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Fleet Uptime Goal</span>
            </div>
            <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-6 rounded-sm shadow-2xl transform hover:-translate-x-8 transition-transform duration-500">
              <span className="block text-4xl font-black text-white italic">ASE</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Expert Certified</span>
            </div>
          </div>

          {/* Decorative glass elements */}
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary-red/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary-blue/20 rounded-full blur-[100px] pointer-events-none" />
        </section>

        <section className="py-24 bg-bg-light">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic mb-6">
                PRECISION <span className="text-primary-red">SERVICE</span> FOR EVERY UNIT
              </h2>
              <p className="text-lg text-foreground/70 font-medium">
                We specialize in managing the unique demands of commercial accounts, offering a streamlined experience designed for your business's success.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {[
                {
                  title: "Fleet Diagnostics",
                  desc: "State-of-the-art digital diagnostics designed to keep your heavy-duty and commercial vehicles operating at peak performance.",
                  image: "/images/diagnostics.png"
                },
                {
                  title: "Certified Experts",
                  desc: "Our ASE-certified professionals are dedicated to comprehensive automotive solutions for the most demanding commercial fleets.",
                  image: "/images/mechanic.png"
                },
                {
                  title: "Business Value",
                  desc: "Strategic maintenance planning and transparent pricing designed to maximize your fleet's uptime and your company's ROI.",
                  image: "/images/pricing.png"
                }
              ].map((item, i) => (
                <div key={i} className="flex flex-col bg-white border border-accent-neutral/20 shadow-sm hover:shadow-2xl transition-all group overflow-hidden rounded-sm">
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="p-10 flex flex-col items-center text-center">
                    <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter italic group-hover:text-primary-red transition-colors">{item.title}</h3>
                    <p className="text-foreground/70 leading-relaxed font-medium">{item.desc}</p>
                    <div className="w-12 h-1 bg-primary-red mt-6 transform origin-left group-hover:scale-x-150 transition-transform duration-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Brand Trust Section */}
        <section className="py-24 bg-white overflow-hidden" id="fleet">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 relative">
                <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl border-b-8 border-primary-red">
                  <Image
                    src="/images/fleet-trust.png"
                    alt="Commercial Fleet Excellence"
                    width={800}
                    height={600}
                    className="object-cover"
                  />
                </div>
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-red/5 -z-10 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-primary-blue/5 -z-10 rounded-full blur-3xl" />
              </div>
              <div className="lg:w-1/2 space-y-8">
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic leading-tight text-bg-dark">
                  RELIABILITY YOU CAN <br />
                  <span className="text-primary-red underline decoration-bg-dark/10 underline-offset-8">COUNT ON.</span>
                </h2>
                <div className="space-y-6 text-lg text-foreground/80 leading-relaxed font-medium">
                  <p>
                    Accurate Auto Repair is your trusted partner for commercial fleet maintenance and repair.
                    Located at 5500 Momont Rd in Missoula, MT, we deliver precise and dependable service to keep your business moving.
                  </p>
                  <p>
                    Our team of certified professionals is dedicated to providing comprehensive automotive solutions,
                    ensuring your vehicles are back on the road safely and efficiently. We specialize in managing the unique demands of commercial accounts.
                  </p>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Priority Fleet Scheduling",
                    "Certified Diesel Technicians",
                    "Detailed Service Reporting",
                    "Commercial Account Management",
                    "Missoula Local Expertise",
                    "Engine & Transmission Specialist"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 font-bold uppercase tracking-tight text-sm text-bg-dark">
                      <span className="w-2 h-2 bg-primary-red rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        {/* Testimonials - Proof of Performance */}
        {false && (
          <section className="py-24 bg-bg-dark text-white overflow-hidden relative">
            <div className="container mx-auto px-4 relative z-10 mb-16">
              <div className="flex flex-col md:flex-row items-end justify-between gap-8 border-b border-white/10 pb-12">
                <div className="max-w-2xl">
                  <span className="text-primary-red text-xs md:text-sm font-black uppercase tracking-[0.4em] mb-4 block">Proof of Performance</span>
                  <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic leading-none">
                    TRUSTED BY THE <br />
                    <span className="text-primary-red">BUSINESS LEADERS</span> OF MISSOULA
                  </h2>
                </div>
                <div className="hidden md:block text-right">
                  <p className="text-accent-neutral/60 font-bold uppercase tracking-widest text-xs">Averaging 500+ Reliable Units</p>
                  <div className="flex items-center gap-2 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-primary-red fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Sliding Track */}
            <div className="relative w-full flex overflow-hidden py-12">
              <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
                {[...Array(2)].map((_, groupIndex) => (
                  <div key={groupIndex} className="flex gap-8 px-4">
                    {[
                      {
                        name: "Logistics Manager",
                        company: "Missoula Express",
                        text: "Accurate Auto is the backbone of our delivery fleet. Their priority scheduling and precision diagnostics keep our trucks on the road 24/7."
                      },
                      {
                        name: "Operations Director",
                        company: "Valley Fleet Services",
                        text: "Professional, transparent, and built for business. They understand that downtime is lost revenue. Highly recommended for any commercial account."
                      },
                      {
                        name: "Business Owner",
                        company: "Mountain West Supply",
                        text: "The only shop in Missoula we trust with our specialized diesel units. Their certified techs are clearly the best in the business."
                      }
                    ].map((cite, i) => (
                      <div
                        key={i}
                        className="inline-block w-[400px] md:w-[500px] bg-white/5 backdrop-blur-xl border border-white/10 p-10 md:p-14 rounded-sm shadow-2xl relative overflow-hidden group"
                      >
                        <div className="absolute top-0 left-0 w-1 h-full bg-primary-red transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
                        <div className="text-primary-red text-6xl font-black opacity-10 absolute top-4 right-8">"</div>
                        <p className="whitespace-normal text-lg md:text-xl font-medium leading-relaxed italic text-accent-neutral/90 mb-10">
                          {cite.text}
                        </p>
                        <div className="relative z-10">
                          <span className="block font-black uppercase tracking-widest text-white text-sm">{cite.name}</span>
                          <span className="block font-bold uppercase tracking-widest text-primary-red text-[10px] mt-1">{cite.company}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle light effect behind track */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-32 bg-primary-red/5 blur-[120px] pointer-events-none" />
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
