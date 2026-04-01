'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

export function CartSummary({ onClose }: { onClose?: () => void }) {
  const { items, totalPrice, totalItems } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleCheckout = async () => {
    if (items.length === 0) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        setError(data.error || 'Something went wrong. Please try again.')
        setLoading(false)
      }
    } catch {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="border-t border-brand-cream-dark pt-4 space-y-4">
      <div className="flex justify-between items-center">
        <span className="font-body text-brand-brown/70">
          Subtotal ({totalItems()} {totalItems() === 1 ? 'item' : 'items'})
        </span>
        <span className="font-display font-bold text-brand-brown text-lg">
          {formatPrice(totalPrice())}
        </span>
      </div>
      <p className="text-xs font-body text-brand-brown/50">
        Shipping & taxes calculated at checkout
      </p>
      {error && (
        <p className="text-sm text-red-500 font-body">{error}</p>
      )}
      <Button
        onClick={handleCheckout}
        disabled={loading || items.length === 0}
        className="w-full"
        size="lg"
      >
        {loading ? 'Redirecting...' : 'Checkout'}
      </Button>
      {onClose && (
        <button
          onClick={() => {
            onClose()
            router.push('/products')
          }}
          className="w-full text-center text-sm font-body text-brand-brown/60 hover:text-brand-pink transition-colors"
        >
          Continue Shopping
        </button>
      )}
    </div>
  )
}
