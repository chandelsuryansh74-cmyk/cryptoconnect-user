import Navigation from "@/components/Navigation";
import Banner from "@/components/sections/Banner";
import Community from "@/components/sections/Community";
import Faq from "@/components/sections/Faq";
import Featured from "@/components/sections/Featured";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/Portfolio";
import Solutions from "@/components/sections/Solutions";
import Trusted from "@/components/sections/Trusted";
import Upgrade from "@/components/sections/Upgrade";
import Whyus from "@/components/sections/Whyus";

const Home = async () => {
  return (
    <>
      <Navigation />
      <Hero />
      <Trusted />
      <Featured />
      <Whyus />
      <Solutions />
      <Banner />
      <Portfolio />
      <Upgrade />
      <Community />
      <Faq />
      <Footer />
    </>
  );
};

export default Home;
