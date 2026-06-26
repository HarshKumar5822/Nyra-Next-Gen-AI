import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nyra — Next-Gen AI Data Automation Platform" },
      {
        name: "description",
        content:
          "AI-powered automation, intelligent workflows, and scalable data processing for modern engineering teams.",
      },
      { property: "og:title", content: "Nyra — Next-Gen AI Data Automation Platform" },
      {
        property: "og:description",
        content: "AI-powered automation, intelligent workflows, and scalable data processing.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section id="platform" aria-hidden className="h-0" />
        <Features />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
