'use client'

import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'
import { CartItem } from '@/components/cart/CartItem'
import { CartSummary } from '@/components/cart/CartSummary'

export default function CartPage() {
  const { items } = useCartStore()

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-brand-pink py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-display font-black text-white text-4xl sm:text-5xl">
            Your Cart
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl block mb-6">🍪</span>
            <h2 className="font-display font-bold text-brand-brown text-2xl mb-3">
              Your cart is empty
            </h2>
            <p className="font-body text-brand-brown/60 mb-8">
              Let&apos;s fix that.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center justify-center font-body font-semibold bg-brand-pink text-white px-8 py-4 rounded-full hover:bg-brand-pink-light transition-colors text-lg"
            >
              Shop Cookies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-cookie shadow-cookie p-6">
                {items.map((item) => (
                  <CartItem key={item.product.id} item={item} />
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-cookie shadow-cookie p-6 lg:sticky lg:top-24">
                <h2 className="font-display font-bold text-brand-brown text-xl mb-4">
                  Order Summary
                </h2>
                <CartSummary />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
