import type { Metadata } from 'next'
import { products } from '@/data/products'
import { ProductCard } from '@/components/products/ProductCard'

export const metadata: Metadata = {
  title: 'All Cookies',
  description: 'Shop all byGossipToad artisanal cookies — Banana Nutella, Triple Chocolate, Strawberry Mochi, and more.',
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-brand-pink py-16 px-4 sm:px-6 text-center">
        <h1 className="font-display font-black text-white text-5xl sm:text-6xl mb-4">
          The Cookies
        </h1>
        <p className="font-body text-white/80 text-lg max-w-md mx-auto">
          Each one baked to order. Pick your favorites.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
