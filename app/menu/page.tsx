import { Navbar } from "@/components/Navbar";
import { MenuCard } from "@/components/MenuCard";
import { menuItems } from "@/lib/menu";

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-paper">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl text-charcoal mb-4">Our Menu</h1>
          <p className="text-charcoal/60 max-w-lg mx-auto">
            From hearty breakfasts to evening cocktails. We have something for everyone.
          </p>
        </div>

        {/* Repeat grid for full menu */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </main>
  );
}