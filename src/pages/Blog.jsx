import { Link } from 'react-router-dom'
import { posts } from '../posts/index.js'

export default function Blog() {
  return (
    <div className="blog-index">
      <header className="blog-index-head">
        <h1 className="blog-index-title">Blog</h1>
        <p className="blog-index-sub">Stories, updates, and reflections from VoiceMark.</p>
      </header>

      <ul className="blog-grid">
        {posts.map(post => (
          <li key={post.slug} className="blog-card">
            <Link to={`/blog/${post.slug}`} className="blog-card-link">
              {post.cover && (
                <div className="blog-card-media">
                  <img
                    src={`${import.meta.env.BASE_URL}${post.cover}`}
                    alt=""
                    loading="lazy"
                  />
                </div>
              )}
              <div className="blog-card-body">
                <p className="blog-card-date">{post.date}</p>
                <h2 className="blog-card-title">{post.title}</h2>
                {post.excerpt && <p className="blog-card-excerpt">{post.excerpt}</p>}
                <span className="blog-card-cta">Read more &rarr;</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
