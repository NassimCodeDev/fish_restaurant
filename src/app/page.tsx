import { Navbar } from '@/components/layout/Navbar/Navbar';
import { Hero } from '@/components/home/Hero/Hero';
import { Signature } from '@/components/home/Signature/Signature';
import { MenuHighlights } from '@/components/home/MenuHighlights/MenuHighlights';
import { Manifesto } from '@/components/home/Manifesto/Manifesto';
import { Atmosphere } from '@/components/home/Atmosphere/Atmosphere';
import { Reservation } from '@/components/home/Reservation/Reservation';
import { Footer } from '@/components/layout/Footer/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Signature />
      <MenuHighlights />
      <Manifesto />
      <Atmosphere />
      <Reservation />
      <Footer />
    </main>
  );
}
