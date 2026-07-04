import Navbar from "../common/Navbar"
import Footer from "../common/Footer"

export default function ToolLayout({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-br from-black via-[#0b0f1a] to-black text-white">
        <section className="max-w-6xl mx-auto px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
          <p className="mt-4 text-gray-400 max-w-2xl">{subtitle}</p>

          <div className="mt-12 bg-white/5 border border-white/10 rounded-3xl p-8">
            {children}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}