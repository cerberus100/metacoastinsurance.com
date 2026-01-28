import { Hero } from "@/components/sections/Hero";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      {/* Temporary placeholders for sections below */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold text-brand-navy">Why Choose Meta Coast?</h2>
            <p className="text-gray-600 leading-relaxed">
              We simplify Medicare so you can focus on what matters most. Our licensed agents
              are dedicated to finding the right coverage for your unique needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { title: "Licensed Agents", desc: "Expert guidance from professionals who understand the market." },
              { title: "Client-First Care", desc: "Your needs come first. We work for you, not the insurance companies." },
              { title: "Year-Round Support", desc: "We are here when you need us, not just during enrollment periods." }
            ].map((item) => (
              <div key={item.title} className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                <h3 className="text-xl font-semibold text-brand-navy mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
