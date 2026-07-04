import { Dumbbell, Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gym-secondary border-t border-gym-red/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 bg-gym-red rounded flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-white font-bold text-xl">
                  Fit<span className="text-gym-red">Maker</span>
                </span>
                <p className="text-gym-muted text-xs">Transform Your Body</p>
              </div>
            </div>
            <p className="text-gym-muted text-sm leading-relaxed mb-5">
              Transform Your Body with FitMaker, Your Trusted Partner in Fitness. With Over{" "}
              <span className="text-gym-red font-semibold">5 Years</span> of Experience.{" "}
              <Link to="/joincommunity" className="text-gym-red font-semibold hover:underline"> Join Our Community</Link> and Start Your
              Journey.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded border border-gym-muted/40 flex items-center justify-center text-gym-muted hover:border-gym-red hover:text-gym-red transition-all"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-gym-red font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <ul className="space-y-2">
                <li>
                  <Link to="/about" className="text-gym-muted hover:text-white text-sm">
                    About Us
                  </Link>
                </li>

                <li>
                  <Link to="/trainers" className="text-gym-muted hover:text-white text-sm">
                    Our Services
                  </Link>
                </li>

                <li>
                  <Link to="/joincommunity" className="text-gym-muted hover:text-white text-sm">
                    Careers
                  </Link>
                </li>

                <li>
                  <Link to="/" className="text-gym-muted hover:text-white text-sm">
                    Blog
                  </Link>
                </li>

                <li>
                  <Link to="/" className="text-gym-muted hover:text-white text-sm">
                    Testimonial
                  </Link>
                </li>

                <li>
                  <Link to="/contact" className="text-gym-muted hover:text-white text-sm">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-gym-red font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/fitness-planner" className="text-gym-muted hover:text-white text-sm">
                  Fitness Tools
                </Link>
              </li>

              <li>
                <Link to="/trainers" className="text-gym-muted hover:text-white text-sm">
                  Workout Videos
                </Link>
              </li>

              <li>
                <Link to="/user/macros" className="text-gym-muted hover:text-white text-sm">
                  Nutrition Guides
                </Link>
              </li>

              <li>
                <Link to="/user/bmi" className="text-gym-muted hover:text-white text-sm">
                  FAQ
                </Link>
              </li>

              <li>
                <Link to="/joincommunity" className="text-gym-muted hover:text-white text-sm">
                  Success Stories
                </Link>
              </li>

              <li>
                <Link to="/plans" className="text-gym-muted hover:text-white text-sm">
                  Membership
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-gym-red font-semibold mb-4">Programs</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/plans" className="text-gym-muted hover:text-white text-sm">
                  Weight Loss
                </Link>
              </li>

              <li>
                <Link to="/plans" className="text-gym-muted hover:text-white text-sm">
                  Building Muscles
                </Link>
              </li>

              <li>
                <Link to="/fitness-planner" className="text-gym-muted hover:text-white text-sm">
                  Home Workout
                </Link>
              </li>

              <li>
                <Link to="/user/goals" className="text-gym-muted hover:text-white text-sm">
                  Gym Plan
                </Link>
              </li>

              <li>
                <Link to="/plans" className="text-gym-muted hover:text-white text-sm">
                  Our Plans
                </Link>
              </li>

              <li>
                <Link to="/joincommunity" className="text-gym-muted hover:text-white text-sm">
                  Fitness Group
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gym-red font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gym-muted text-sm">
                <MapPin className="w-4 h-4 text-gym-red mt-0.5 shrink-0" />
                India, Maharashtra, Amravati 
              </li>
              <li className="flex items-center gap-2 text-gym-muted text-sm">
                <Phone className="w-4 h-4 text-gym-red shrink-0" />
                 9834501373
              </li>
              <li className="flex items-center gap-2 text-gym-muted text-sm">
                <Mail className="w-4 h-4 text-gym-red shrink-0" />
                fitmaker@gymfitness.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gym-red/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gym-muted text-sm">© 2024 FitMaker. All rights reserved.</p>
          <p className="text-gym-muted text-sm">Designed & Developed by: Gaurav Fule</p>
          <p className="text-gym-muted text-sm">Privacy Policy · Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
