import type { Metadata } from 'next'
import Link from 'next/link'
import { SuccessClearCart } from './SuccessClearCart'

export const metadata: Metadata = {
  title: 'Order Confirmed!',
}

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <SuccessClearCart />
      <div className="text-center max-w-lg">
        {/* Checkmark */}
        <div className="w-20 h-20 bg-brand-pink rounded-full flex items-center justify-center mx-auto mb-8">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="white"
            className="w-10 h-10"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-11.25" />
          </svg>
        </div>

        <h1 className="font-display font-black text-brand-brown text-4xl sm:text-5xl mb-4">
          Order confirmed!
        </h1>
        <p className="font-body text-brand-brown/70 text-lg mb-2">
          Your cookies are on their way. 🍪
        </p>
        <p className="font-body text-brand-brown/50 text-base mb-10">
          We&apos;ll send you a confirmation email with your order details.
        </p>

        <Link
          href="/products"
          className="inline-flex items-center justify-center font-body font-semibold bg-brand-pink text-white px-8 py-4 rounded-full hover:bg-brand-pink-light transition-colors text-lg"
        >
          Keep Shopping
        </Link>
      </div>
    </div>
  )
}
