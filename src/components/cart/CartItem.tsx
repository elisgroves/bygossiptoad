'use client'

import Image from 'next/image'
import { CartItem as CartItemType } from '@/types'
import { useCartStore } from '@/store/cartStore'
import { QuantitySelector } from '@/components/ui/QuantitySelector'
import { formatPrice } from '@/lib/utils'

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore()

  return (
    <div className="flex gap-4 py-4 border-b border-brand-cream-dark last:border-0">
      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
        <Image
          src={item.product.images[0]}
          alt={item.product.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-display font-bold text-brand-brown text-sm leading-tight">
            {item.product.name}
          </h3>
          <button
            onClick={() => removeItem(item.product.id)}
            className="text-brand-brown/40 hover:text-brand-pink transition-colors text-lg leading-none flex-shrink-0"
            aria-label="Remove item"
          >
            ×
          </button>
        </div>
        <p className="text-brand-pink font-semibold font-body text-sm mt-1">
          {formatPrice(item.product.price)}
        </p>
        <div className="mt-2">
          <QuantitySelector
            quantity={item.quantity}
            onIncrease={() => updateQuantity(item.product.id, item.quantity + 1)}
            onDecrease={() => updateQuantity(item.product.id, item.quantity - 1)}
          />
        </div>
      </div>
    </div>
  )
}
