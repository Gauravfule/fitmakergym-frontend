import Navbar from "../components/common/Navbar"
import Footer from "../components/common/Footer"
import aboutImg from "../assets/about-fitness.png"
import { useNavigate } from "react-router-dom"

export default function AboutUs() {

  const navigate=useNavigate();
  return (
    <>
      <Navbar />

      <main className="bg-gradient-to-br from-black via-[#0b0f1a] to-black text-white">
        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-sm tracking-widest text-primary mb-3">
              ABOUT FITMAKER
            </p>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Transforming Lives Through
              <span className="text-primary"> Fitness & Nutrition</span>
            </h1>

            <p className="mt-6 text-gray-400 leading-relaxed">
              FitMaker is a premium fitness & nutrition coaching platform
              designed to help you lose weight, build muscle, and live a
              healthier life with expert guidance tailored to your goals.
            </p>

            <div className="mt-8 flex gap-4">
              <button 
                 onClick={()=>navigate("/joincommunity")}
                 className="bg-primary text-black px-6 py-3 rounded-full font-semibold hover:opacity-90 transition">
                Get Started
              </button>

              <button 
                onClick={() => navigate("/trainers")}
                className="border border-gray-600 px-6 py-3 rounded-full hover:bg-white/10 transition">
                Meet Our Coaches
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <img
              src={aboutImg}
              alt="Fitness coaching"
              className="relative rounded-3xl shadow-2xl"
            />
          </div>
        </section>

        {/* STATS */}
        <section className="border-y border-white/10 py-16">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <Stat value="700+" label="Certified Coaches" />
            <Stat value="20k+" label="5-Star Reviews" />
            <Stat value="400k+" label="Transformations" />
            <Stat value="15+" label="Fitness Categories" />
          </div>
        </section>

        {/* OUR MISSION */}
        <section className="max-w-6xl mx-auto px-6 py-24">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-gray-400 max-w-4xl leading-relaxed">
            Our mission is to make world-class fitness and nutrition coaching
            accessible to everyone. We believe real results come from
            personalized guidance, consistency, and expert support — not
            shortcuts.
          </p>
        </section>

        {/* VALUES */}
        <section className="max-w-7xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-8">
          <ValueCard
            title="Personalized Coaching"
            text="Every body is different. Our plans are customized to your lifestyle, goals, and fitness level."
          />
          <ValueCard
            title="Certified Experts"
            text="Train with verified, experienced coaches across fitness, yoga, rehab, and nutrition."
          />
          <ValueCard
            title="Sustainable Results"
            text="No crash diets or shortcuts. We focus on habits that deliver long-term transformation."
          />
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-primary to-red-500 py-20 text-black text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Start Your Fitness Journey Today
          </h2>
          <p className="mt-4 opacity-90">
            Join thousands who transformed their lives with FitMaker.
          </p>
          <button 
            onClick={() => navigate("/trainers")}
            className="mt-8 bg-black text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transition">
            Find Your Coach
          </button>
        </section>
      </main>

      <Footer />
    </>
  )
}

/* ------------------ COMPONENTS ------------------ */

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-3xl font-bold text-primary">{value}</p>
      <p className="mt-2 text-gray-400">{label}</p>
    </div>
  )
}

function ValueCard({
  title,
  text,
}: {
  title: string
  text: string
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{text}</p>
    </div>
  )
}