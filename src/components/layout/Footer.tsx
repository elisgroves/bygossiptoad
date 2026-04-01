import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-brand-brown text-brand-cream">
      {/* Green accent bar */}
      <div className="h-1.5 bg-brand-green" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 flex-shrink-0 rounded-full overflow-hidden ring-2 ring-brand-green">
                <Image
                  src="/images/toad-mascot.jpg"
                  alt="Gossip Toad mascot"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="font-display font-bold text-2xl text-brand-pink">
                byGossipToad
              </p>
            </div>
            <p className="font-body text-brand-cream/60 text-sm">
              Artisanal cookies baked to order in New York City.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-display font-bold text-sm uppercase tracking-widest text-brand-green mb-4">
              Shop
            </p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products"
                  className="font-body text-brand-cream/70 hover:text-brand-green transition-colors text-sm"
                >
                  All Cookies
                </Link>
              </li>
              <li>
                <Link
                  href="/products/banana-nutella"
                  className="font-body text-brand-cream/70 hover:text-brand-green transition-colors text-sm"
                >
                  Banana Nutella
                </Link>
              </li>
              <li>
                <Link
                  href="/products/triple-chocolate"
                  className="font-body text-brand-cream/70 hover:text-brand-green transition-colors text-sm"
                >
                  Triple Chocolate
                </Link>
              </li>
              <li>
                <Link
                  href="/products/strawberry-mochi"
                  className="font-body text-brand-cream/70 hover:text-brand-green transition-colors text-sm"
                >
                  Strawberry Mochi
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="font-display font-bold text-sm uppercase tracking-widest text-brand-green mb-4">
              Follow the gossip
            </p>
            <a
              href="https://instagram.com/bygossiptoad"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-brand-cream/70 hover:text-brand-green transition-colors text-sm"
            >
              @bygossiptoad on Instagram
            </a>
          </div>
        </div>

        <div className="border-t border-brand-cream/10 mt-10 pt-6 text-center">
          <p className="font-body text-brand-cream/40 text-xs">
            © {new Date().getFullYear()} byGossipToad. All rights reserved. Made with love in NYC.
          </p>
        </div>
      </div>
    </footer>
  )
}
