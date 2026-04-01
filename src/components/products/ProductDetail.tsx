'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { QuantitySelector } from '@/components/ui/QuantitySelector'

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem, openCart } = useCartStore()

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
    setAdded(true)
    openCart()
    setTimeout(() => setAdded(false), 2000)
  }

  const badgeVariant =
    product.category === 'limited' ? 'green' : product.category === 'seasonal' ? 'yellow' : 'pink'
  const badgeLabel =
    product.category === 'limited' ? 'Limited' : product.category === 'seasonal' ? 'Seasonal' : 'Classic'

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        <nav className="flex items-center gap-2 font-body text-sm text-brand-brown/50">
          <Link href="/products" className="hover:text-brand-pink transition-colors">
            All Cookies
          </Link>
          <span>›</span>
          <span className="text-brand-brown">{product.name}</span>
        </nav>
      </div>

      {/* Detail */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <div className="relative aspect-square rounded-cookie overflow-hidden shadow-cookie">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Info */}
          <div className="lg:sticky lg:top-24">
            <Badge variant={badgeVariant} className="mb-4">
              {badgeLabel}
            </Badge>
            <h1 className="font-display font-black text-brand-brown text-4xl sm:text-5xl mb-3">
              {product.name}
            </h1>
            <p className="font-body text-brand-pink font-semibold text-lg mb-4">
              {product.tagline}
            </p>
            <p className="font-body text-brand-brown/70 text-base leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Flavor tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {product.flavors.map((flavor) => (
                <span
                  key={flavor}
                  className="px-3 py-1 rounded-full bg-brand-cream-dark font-body text-sm text-brand-brown/70 capitalize"
                >
                  {flavor}
                </span>
              ))}
            </div>

            {/* Price */}
            <p className="font-display font-black text-brand-pink text-3xl mb-6">
              {formatPrice(product.price)}
              <span className="font-body font-normal text-brand-brown/50 text-base ml-2">
                per cookie
              </span>
            </p>

            {/* Quantity + Add */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <QuantitySelector
                quantity={quantity}
                onIncrease={() => setQuantity((q) => q + 1)}
                onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
              />
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="flex-1 sm:flex-none"
              >
                {added ? '✓ Added!' : `Add ${quantity > 1 ? `${quantity} ` : ''}to Cart`}
              </Button>
            </div>

            <p className="font-body text-brand-brown/40 text-xs">
              Free shipping on orders over $30 · Baked fresh to order
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
