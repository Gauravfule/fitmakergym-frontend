// src/components/user/BlogPosts.tsx
import { blogs } from "../Data/blogData";

const BlogPosts = () => {
  return (
    <section className="relative py-24 bg-gradient-to-br from-black via-[#1a0f0f] to-black">
      
      

      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex justify-between items-center">
          <h2 className="text-4xl font-bold text-white">
            Fitmaker <span className="text-red-500">Blog Posts</span>
          </h2>

          <div className="flex gap-3">
            <button className="w-11 h-11 rounded-xl border border-white/30 text-white hover:bg-white/10">
              ←
            </button>
            <button className="w-11 h-11 rounded-xl border border-white/30 text-white hover:bg-white/10">
              →
            </button>
          </div>
        </div>

        <p className="mt-6 text-gray-300 max-w-3xl">
          Discover Essential Tips To Maximize Your Workout Results And Reach Your Fitness Goals Faster.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Large Card */}
        {blogs
          .filter(b => b.large)
          .map((blog, i) => (
            <div
              key={i}
              className="relative col-span-1 lg:col-span-2 h-[430px] rounded-2xl overflow-hidden group"
            >
              <img
                src={blog.image}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-3xl font-bold text-white">
                  {blog.title}
                </h3>

                <div className="flex items-center gap-4 mt-4 text-gray-300 text-sm">
                  <span>📅 {blog.date}</span>
                  <span>📋 {blog.category}</span>
                </div>

                <button className="mt-4 text-red-500 flex items-center gap-2 hover:gap-3 transition">
                  Learn More →
                </button>
              </div>
            </div>
          ))}

        {/* Right Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {blogs
            .filter(b => !b.large)
            .map((blog, i) => (
              <div
                key={i}
                className="relative h-[200px] rounded-2xl overflow-hidden group"
              >
                <img
                  src={blog.image}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="text-lg font-semibold text-white">
                    {blog.title}
                  </h4>

                  <p className="text-sm text-gray-300 mt-1">
                    📋 {blog.category}
                  </p>

                  <button className="mt-2 text-sm text-red-500 flex items-center gap-2">
                    Learn More →
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* View All */}
      <div className="flex justify-center mt-14">
        <button className="px-6 py-2 rounded-full border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-black transition">
          View All →
        </button>
      </div>
    </section>
  );
};

export default BlogPosts;