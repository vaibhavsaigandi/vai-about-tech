import Link from 'next/link'
import { notFound } from 'next/navigation'
import { allPosts, formatDate } from '../../../lib/posts'
import { site } from '../../../lib/site'

export const dynamicParams = false
export const generateStaticParams = () => allPosts().map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = allPosts().find((p) => p.slug === slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.summary,
    openGraph: { type: 'article', title: post.title, description: post.summary, publishedTime: post.date, url: `/posts/${post.slug}` },
    alternates: { canonical: `/posts/${post.slug}` },
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = allPosts().find((p) => p.slug === slug)
  if (!post) notFound()
  const ld = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, datePublished: post.date,
    description: post.summary, author: { '@type': 'Person', name: site.author, url: site.portfolio },
  }
  return (
    <article>
      <p><Link href="/">All posts</Link></p>
      <h1>{post.title}</h1>
      <p className="meta">{formatDate(post.date)} · {post.minutes} min read</p>
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </article>
  )
}
