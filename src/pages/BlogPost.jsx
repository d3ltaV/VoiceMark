import { Link, useParams } from 'react-router-dom'
import { getPost } from '../posts/index.js'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)

  if (!post) {
    return (
      <article className="blog-panel blog-missing">
        <h1 className="blog-title">Post not found</h1>
        <p>
          We couldn't find that post. <Link to="/blog">Back to all posts</Link>.
        </p>
      </article>
    )
  }

  const { title, date, Body } = post
  return (
    <article className="blog-panel">
      <Link to="/blog" className="blog-back">&larr; All posts</Link>
      <header className="blog-head">
        <p className="blog-meta">{date}</p>
        <h1 className="blog-title">{title}</h1>
      </header>
      <Body />
    </article>
  )
}
