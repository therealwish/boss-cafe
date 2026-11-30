import { MenuItem } from "@/lib/menu";

export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="group bg-paper border border-charcoal/10 overflow-hidden hover:border-clay/30 transition-colors">
      <div className="aspect-square relative overflow-hidden bg-charcoal/5">
        <img 
          src={item.image} 
          alt={item.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif text-xl text-charcoal">{item.name}</h3>
          <span className="font-mono text-sm text-clay">{item.price}</span>
        </div>
        <p className="text-sm text-charcoal/60 leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
}