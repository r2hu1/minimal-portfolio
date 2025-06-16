import Experience from "@/components/experience";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import RecentWorks from "@/components/recent-works";

export default function Home() {
  return (
    <div className=" px-6 max-w-4xl py-8 md:py-10 mx-auto">
      <Header />
      <Hero />
      <RecentWorks />
      <Experience />
      <Footer />
    </div>
  );
}
