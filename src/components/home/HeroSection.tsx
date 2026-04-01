import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export function HeroSection() {
  return (
    <>
      <section className="bg-brand-cream min-h-[90vh] flex items-center overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Text */}
          <div>
            <p className="font-body text-brand-green uppercase tracking-widest text-sm font-semibold mb-4">
              New York City
            </p>
            <h1 className="font-display font-black text-brand-brown text-5xl sm:text-6xl lg:text-7xl leading-none mb-6 text-balance">
              Cookies that{' '}
              <span className="text-brand-pink">gossip.</span>
            </h1>
            <p className="font-body text-brand-brown/60 text-lg sm:text-xl mb-10 max-w-md">
              Made in small batches. Bold flavors. Louder looks. Gone fast.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <Button size="lg">Shop Now</Button>
              </Link>
              <Link href="/#about">
                <Button size="lg" variant="ghost">
                  Our Story
                </Button>
              </Link>
            </div>
          </div>

          {/* Right side: cookie collage + toad */}
          <div className="hidden lg:block relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-square rounded-cookie overflow-hidden shadow-cookie">
                <Image
                  src="/images/banana-nutella.jpg"
                  alt="Banana Nutella cookies"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="relative aspect-square rounded-cookie overflow-hidden shadow-cookie mt-8">
                <Image
                  src="/images/strawberry-mochi.jpg"
                  alt="Strawberry Mochi cookies"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="relative aspect-square rounded-cookie overflow-hidden shadow-cookie -mt-8">
                <Image
                  src="/images/triple-chocolate.jpg"
                  alt="Triple Chocolate cookies"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="relative aspect-square rounded-cookie overflow-hidden shadow-cookie">
                <Image
                  src="/images/packaging-boxes.jpg"
                  alt="Gossip Toad packaging"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

          </div>

          {/* Mobile: single image */}
          <div className="relative aspect-video w-full rounded-cookie overflow-hidden shadow-cookie lg:hidden">
            <Image
              src="/images/banana-nutella.jpg"
              alt="Banana Nutella cookies"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Green marquee banner */}
      <div className="bg-brand-green py-3 overflow-hidden whitespace-nowrap">
        <div className="inline-flex animate-marquee gap-12">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="font-display font-black text-white text-sm uppercase tracking-widest">
              Baked to order &nbsp;·&nbsp; New York City &nbsp;·&nbsp; byGossipToad &nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
