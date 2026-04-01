import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { products, getProductBySlug } from '@/data/products'
import { ProductDetail } from '@/components/products/ProductDetail'
import { ProductCard } from '@/components/products/ProductCard'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug)
  if (!product) return { title: 'Not Found' }
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.images[0]] },
  }
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const related = products.filter((p) => p.slug !== params.slug).slice(0, 2)

  return (
    <>
      <ProductDetail product={product} />

      {/* Related products */}
      <section className="bg-brand-cream-dark py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-black text-brand-brown text-3xl mb-8">
            You might also like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
