import Image from 'next/image'

export function BrandStory() {
  return (
    <section id="about" className="bg-brand-cream-dark py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-cookie overflow-hidden shadow-cookie">
              <Image
                src="/images/packaging-boxes.jpg"
                alt="Gossip Toad branded packaging boxes"
                fill
                className="object-cover"
              />
            </div>
            {/* Accent card */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-brand-pink text-white px-6 py-4 rounded-cookie shadow-lg max-w-[200px]">
              <p className="font-display font-black text-2xl leading-none">NYC</p>
              <p className="font-body text-white/80 text-xs mt-1">Baked to order</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="font-body text-brand-pink uppercase tracking-widest text-sm font-semibold mb-4">
              Our story
            </p>
            <h2 className="font-display font-black text-brand-brown text-4xl sm:text-5xl mb-6 text-balance">
              Born from a love of bold flavors.
            </h2>
            <blockquote className="font-display font-bold text-brand-pink text-xl sm:text-2xl mb-6 border-l-4 border-brand-pink pl-5">
              &ldquo;We make cookies that make people talk.&rdquo;
            </blockquote>
            <p className="font-body text-brand-brown/70 text-base sm:text-lg mb-4 leading-relaxed">
              Gossip Toad started as a pop-up in New York City — cookies at farmer&apos;s
              markets, community runs, and neighborhood events. The kind of cookie that
              stops people mid-sentence and makes them ask, &ldquo;Wait, what is that?&rdquo;
            </p>
            <p className="font-body text-brand-brown/70 text-base sm:text-lg leading-relaxed">
              Everything is baked in small batches with real ingredients, bold combinations,
              and zero shortcuts. Now you can order them online — and we&apos;ll bring the gossip
              straight to your door.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
