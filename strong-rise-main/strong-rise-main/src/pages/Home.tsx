import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Hero from "@/components/user/Hero";
import Services from "@/components/user/Services";
import Plans from "@/components/user/Plans";
import FitnessTools from "@/components/user/FitnessTools";
import Testimonials from "@/components/user/Testimonials";
import Trainers from "@/components/user/Trainers";
import BlogPosts from "@/components/user/BlogPosts";
import JoinCommunity from "@/components/user/JoinCommunity";
import Equipment from "@/components/user/Equipment";

export default function Home() {
  return (
    <div className="bg-gym-bg min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Plans />
      <FitnessTools />
      <Testimonials />
      <Trainers/>
      <Equipment/>
      {/* <BlogPosts/> */}
      <JoinCommunity/>
      <Footer />
    </div>
  );
}
