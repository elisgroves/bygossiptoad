import Image from 'next/image'

const lifestyleImages = [
  { src: '/images/lifestyle-bag-1.jpg', alt: 'Gossip Toad at a community event' },
  { src: '/images/lifestyle-bag-2.jpg', alt: 'Holding a Gossip Toad cookie' },
  { src: '/images/lifestyle-bag-3.jpg', alt: 'Pink Gossip Toad bag' },
  { src: '/images/lifestyle-3.jpg', alt: 'Cookie announcement' },
  { src: '/images/lifestyle-4.jpg', alt: 'Cookies for runners' },
  { src: '/images/lifestyle-8.jpg', alt: 'Gossip Toad lifestyle' },
]

export function InstagramStrip() {
  return (
    <section className="py-16 bg-brand-cream overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
        <p className="font-body text-brand-green uppercase tracking-widest text-sm font-semibold mb-2">
          Follow the gossip
        </p>
        <h2 className="font-display font-black text-brand-brown text-3xl sm:text-4xl">
          @bygossiptoad
        </h2>
      </div>

      <div className="flex gap-4 px-4 sm:px-6 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide">
        {lifestyleImages.map((img, i) => (
          <a
            key={i}
            href="https://instagram.com/bygossiptoad"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex-shrink-0 w-52 sm:w-64 aspect-square rounded-cookie overflow-hidden group snap-start"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-brand-green/0 group-hover:bg-brand-green/20 transition-colors duration-300" />
          </a>
        ))}
      </div>
    </section>
  )
}
