import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-paper/90 backdrop-blur-md border-b border-charcoal/10">
      <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="font-serif text-2xl tracking-tight text-charcoal font-bold">
          BOSS CAFE.
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-charcoal/80">
          <Link href="/menu" className="hover:text-clay transition-colors">Menu</Link>
          <a href="tel:0777096361" className="hover:text-clay transition-colors">Call Us</a>
          <a href="https://maps.google.com/?q=Boss+Cafe+Harare" target="_blank" className="bg-charcoal text-paper px-5 py-2.5 rounded-sm hover:bg-clay transition-colors">
            Directions
          </a>
        </nav>
      </div>
    </header>
  );
}