import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Positioning } from "@/components/Positioning";
import { HowItWorks } from "@/components/HowItWorks";
import { Coverage } from "@/components/Coverage";
import { Results } from "@/components/Results";
import { Advantage } from "@/components/Advantage";
import { WhoThisIsFor } from "@/components/WhoThisIsFor";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Positioning />
        <HowItWorks />
        <Coverage />
        <Results />
        <Advantage />
        <WhoThisIsFor />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
