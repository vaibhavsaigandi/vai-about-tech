import Link from 'next/link'
import { allPosts, formatDate } from '../lib/posts'
import { site } from '../lib/site'

export default function Home() {
  const posts = allPosts()
  return (
    <>
      <h1>{site.name}</h1>
      <p className="lead">{site.tagline}</p>
      {posts.length === 0 ? (
        <p className="empty">No posts yet. Add a Markdown file to the posts folder to publish the first one.</p>
      ) : (
        <ul className="posts">
          {posts.map((p) => (
            <li key={p.slug} className="card">
              <h2><Link href={`/posts/${p.slug}`}>{p.title}</Link></h2>
              <p className="meta">{formatDate(p.date)} · {p.minutes} min read</p>
              {p.summary && <p>{p.summary}</p>}
              {p.tags.length > 0 && <p className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</p>}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
