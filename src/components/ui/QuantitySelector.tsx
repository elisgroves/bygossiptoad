'use client'

interface QuantitySelectorProps {
  quantity: number
  onIncrease: () => void
  onDecrease: () => void
  min?: number
}

export function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
}: QuantitySelectorProps) {
  return (
    <div className="flex items-center gap-3 border-2 border-brand-cream-dark rounded-full px-2 py-1 w-fit">
      <button
        onClick={onDecrease}
        disabled={quantity <= min}
        className="w-7 h-7 flex items-center justify-center rounded-full text-brand-brown hover:bg-brand-pink hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed font-bold text-lg leading-none"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="w-6 text-center font-body font-semibold text-brand-brown">
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        className="w-7 h-7 flex items-center justify-center rounded-full text-brand-brown hover:bg-brand-pink hover:text-white transition-colors font-bold text-lg leading-none"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}
