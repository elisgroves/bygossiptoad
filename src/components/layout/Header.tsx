'use client'

import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'

export function Header() {
  const { totalItems, openCart } = useCartStore()
  const count = totalItems()

  return (
    <header className="sticky top-0 z-40 bg-brand-cream/95 backdrop-blur-sm border-b border-brand-green/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group">
          <span className="font-display font-bold text-xl sm:text-2xl text-brand-pink group-hover:text-brand-pink-light transition-colors">
            byGossipToad
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden sm:flex items-center gap-8">
          <Link
            href="/products"
            className="font-body text-brand-brown hover:text-brand-green transition-colors font-medium"
          >
            Shop
          </Link>
          <Link
            href="/#about"
            className="font-body text-brand-brown hover:text-brand-green transition-colors font-medium"
          >
            About
          </Link>
        </nav>

        {/* Cart button */}
        <button
          onClick={openCart}
          className="relative flex items-center gap-2 font-body font-medium text-brand-brown hover:text-brand-pink transition-colors"
          aria-label={`Open cart, ${count} items`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
            />
          </svg>
          {count > 0 && (
            <span className="absolute -top-2 -right-2 bg-brand-pink text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {count > 9 ? '9+' : count}
            </span>
          )}
          <span className="hidden sm:inline">Cart</span>
        </button>
      </div>
    </header>
  )
}
