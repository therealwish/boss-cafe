import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { MenuCard } from "@/components/MenuCard";
import { menuItems } from "@/lib/menu";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-charcoal text-paper px-6 text-center">
        
        {/* Changed bg-center to bg-top */}
        <div className="absolute inset-0 opacity-50 bg-[url('/images/hero.jpg')] bg-cover bg-top" />
        
        <div className="relative z-10 max-w-2xl">
          <p className="font-mono text-sm uppercase tracking-widest text-clay mb-4">
            Harare, Zimbabwe
          </p>
          <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">
            The best looking cafe in Harare.
          </h1>
          <p className="text-lg text-paper/90 mb-10">
            Great food, relaxed vibes, and the best cappuccino in town. Open today until 8 pm.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/menu" 
              className="bg-clay text-paper px-8 py-3.5 font-medium hover:bg-clay/90 transition-colors"
            >
              View the Menu
            </Link>
            <a 
              href="https://maps.google.com/?q=Boss+Cafe+Harare" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-paper text-charcoal px-8 py-3.5 font-medium hover:bg-paper/90 transition-colors"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Info Bar */}
      <section className="bg-sage/10 border-b border-charcoal/10 py-6 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-charcoal/80">
          <p>📍 60 Bedford Road, King George Rd, Harare</p>
          <p>📞 077 709 6361</p>
          <p className="text-clay">Open • Closes 8 pm</p>
        </div>
      </section>

      {/* Popular Menu Items */}
      <section className="py-24 px-6 bg-paper">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-3xl text-charcoal mb-2">Popular Right Now</h2>
              <p className="text-charcoal/60">What everyone is ordering.</p>
            </div>
            <Link href="/menu" className="text-sm font-medium text-clay hover:underline hidden md:block">
              See full menu →
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {menuItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link href="/menu" className="text-sm font-medium text-clay hover:underline">
              See full menu →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}