import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import FleetPageClient from "@/components/fleet-page-client";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Fleet & Commercial Partnerships",
    description: "Exclusive fleet maintenance rates and priority service for Missoula businesses. Apply for our $100/hr Commercial Select status today.",
    alternates: {
        canonical: "https://accurateautorepairmissoula.com/fleet"
    }
};

export default function FleetPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <FleetPageClient />
            <Footer />
        </div>
    );
}
