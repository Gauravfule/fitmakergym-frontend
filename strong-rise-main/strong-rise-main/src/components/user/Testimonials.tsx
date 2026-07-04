import { FC } from "react";
import trainer from "@/assets/rishiraj_shekhavat-removebg-preview.png";
import trainer1 from "@/assets/rohitmaher-removebg-preview.png";
import trainer2 from "@/assets/trainer-2.png";

const Testimonials: FC = () => {
  return (
    <section className="relative py-24 px-6 bg-black overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-900/30 via-black to-orange-900/30 blur-3xl" />

      {/* Heading */}
      <div className="relative z-10 max-w-5xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-bold text-white">
          What Our <span className="text-red-500">Customers</span> Say
        </h2>
        <p className="mt-4 text-gray-300">
          At This Part You Can See Few Of The Many Positive Reviews Of Our Customers.
        </p>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
        
        {/* Left image */}
        <div className="flex justify-center">
          <img
            src={trainer}
            alt="Trainer"
            className="max-h-[420px] object-contain"
          />
        </div>

        {/* Testimonial card */}
        <div className="lg:col-span-1 bg-gradient-to-br from-red-900/80 to-red-800/80 rounded-2xl p-8 text-white relative">
          <span className="absolute top-6 right-6 text-6xl text-red-500 font-bold">“</span>

          <h3 className="text-2xl font-semibold">Rishiraj</h3>
          <p className="text-sm text-gray-200 mb-4">Our Trainer</p>

          <p className="text-sm leading-relaxed text-gray-100">
            I've Been Using Fitmaker For The Past Three Months, And I'm Genuinely Impressed.
            The Website Is Easy To Navigate, And Everything Is Laid Out Clearly. I Purchased
            The Premium Plan, And The Personalized Coaching Has Been A Game-Changer For Me.
            My Coach Is Incredibly Supportive And Always Available To Answer My Questions.
            The Weekly Video Sessions Keep Me Motivated, And The Custom Meal Plans Have Helped
            Me Stay On Track With My Goals. Highly Recommended For Anyone Serious About Their
            Fitness Journey!
          </p>
        </div>

        {/* Right thumbnails */}
        <div className="flex justify-center gap-6">
          <div className="relative w-28 h-72 rounded-2xl overflow-hidden bg-orange-900">
            <img
              src={trainer1}
              alt="Josh Oliver"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm rotate-[-90deg]">
              Rohit Mane
            </span>
          </div>

          <div className="relative w-28 h-72 rounded-2xl overflow-hidden bg-orange-900">
            <img
              src={trainer2}
              alt="Edward Hawley"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm rotate-[-90deg]">
              Rahul sharma
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="relative z-10 flex justify-center mt-12 gap-4">
        {/* <button className="w-10 h-10 border border-white/30 rounded-lg text-white">
          ←
        </button>
        <button className="w-10 h-10 border border-white/30 rounded-lg text-white">
          →
        </button> */}
      </div>
    </section>
  );
};

export default Testimonials;