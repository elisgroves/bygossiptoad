import Link from 'next/link'
import { getFeaturedProducts } from '@/data/products'
import { ProductCard } from '@/components/products/ProductCard'

export function ProductGrid() {
  const products = getFeaturedProducts()

  return (
    <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <p className="font-body text-brand-green uppercase tracking-widest text-sm font-semibold mb-2">
            The lineup
          </p>
          <h2 className="font-display font-black text-brand-brown text-4xl sm:text-5xl">
            Fan Favorites
          </h2>
        </div>
        <Link
          href="/products"
          className="font-body font-semibold text-brand-pink hover:text-brand-pink-light transition-colors underline underline-offset-4"
        >
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
