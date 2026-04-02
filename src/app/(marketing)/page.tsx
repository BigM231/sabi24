import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Testimonials from "@/components/landing/Testimonials";
import FinalCTA from "@/components/landing/FinalCTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sabi24 — Know your sales. Grow your business.",
  description: "The focused, offline-first app for African market women and SMEs.",
};

export default function LandingPage() {
  // Page 1: Homepage (/) — "The Door"
  // Max scroll: 3 screen-heights on mobile
  return (
    <>
      <Hero />
      <HowItWorks />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
