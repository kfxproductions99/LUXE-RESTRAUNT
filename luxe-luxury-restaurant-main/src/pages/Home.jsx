import MainLayout from "../layouts/MainLayout";
import Hero from "../sections/Hero";
import About from "../sections/About";
import FeaturedDishes from "../sections/FeaturedDishes";
import StatsSection from "../sections/StatsSection";
import GallerySection from "../sections/GallerySection";
import ReservationCTA from "../sections/ReservationCTA";

const Home = () => {
  return (
    <MainLayout>

      <Hero />

      <About />

      <FeaturedDishes />

      <StatsSection />

      <GallerySection />

      <ReservationCTA />

    </MainLayout>
  );
};

export default Home;