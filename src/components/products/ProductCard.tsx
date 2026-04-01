'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, openCart } = useCartStore()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
    openCart()
  }

  const badgeVariant =
    product.category === 'limited' ? 'green' : product.category === 'seasonal' ? 'yellow' : 'pink'
  const badgeLabel =
    product.category === 'limited' ? 'Limited' : product.category === 'seasonal' ? 'Seasonal' : 'Classic'

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-white rounded-cookie shadow-cookie overflow-hidden hover:shadow-xl transition-shadow duration-300">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <Badge variant={badgeVariant}>{badgeLabel}</Badge>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <h3 className="font-display font-bold text-xl text-brand-brown mb-1">
            {product.name}
          </h3>
          <p className="font-body text-brand-brown/60 text-sm mb-4 line-clamp-2">
            {product.tagline}
          </p>
          <div className="flex items-center justify-between gap-3">
            <span className="font-display font-bold text-brand-pink text-lg">
              {formatPrice(product.price)}
            </span>
            <Button size="sm" onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </Link>
  )
}
