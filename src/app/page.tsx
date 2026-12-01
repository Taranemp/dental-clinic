import { Header } from "@/components/home/header";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { BeforeAfter } from "@/components/home/before-after";
import { Doctors } from "@/components/home/doctors";
import { Testimonials } from "@/components/home/testimonials";
import { Blog } from "@/components/home/blog";
import { Footer } from "@/components/home/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <Doctors />
        <Testimonials />
        <Blog />
      </main>
      <Footer />
    </>
  );
}
