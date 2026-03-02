"use client";

import { useState } from "react";
import FleetContent from "@/components/fleet-content";

export default function FleetPageClient() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setIsModalOpen(false);
        }, 3000);
    };

    return (
        <FleetContent
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            isSubmitted={isSubmitted}
            handleSubmit={handleSubmit}
        />
    );
}
