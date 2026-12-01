import {Link, useParams} from 'react-router-dom';
import useDataBlogStore from '../store/useDataBlogStore';
import useDocumentTitle from '../hooks/useDocumentTitle';
import {formatDate, hostOf, readingTime, toIsoDate} from '../utils/format';
import avatar from '../assets/img/cristian-back.webp';

const PostPage = () => {
  const {id} = useParams();
  const {dataBlog, loading, loaded, error} = useDataBlogStore();
  const index = dataBlog.findIndex((p) => p.id === id);
  const post = index >= 0 ? dataBlog[index] : undefined;
  // The list is sorted newest first.
  const newer = index > 0 ? dataBlog[index - 1] : undefined;
  const older = index >= 0 ? dataBlog[index + 1] : undefined;
  useDocumentTitle(post?.title);

  if (loading || (!loaded && !error)) {
    return (
      <div className="container article" aria-busy="true">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--line" />
        <div className="skeleton skeleton--line" />
        <div className="skeleton skeleton--line short" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container article">
        <p className="eyebrow">404</p>
        <h1 className="article__title">Post not found</h1>
        <p className="article__lead">
          This post may have been moved or removed.
        </p>
        <Link to="/" className="button">
          ← Back to all posts
        </Link>
      </div>
    );
  }

  return (
    <article className="container article">
      <Link to="/" className="back-link">
        ← All posts
      </Link>

      <header className="article__header">
        <Link
          to={`/?category=${encodeURIComponent(post.category)}`}
          className="chip chip--link">
          {post.category}
        </Link>
        <h1 className="article__title">{post.title}</h1>
        <div className="article__meta">
          <img src={avatar} alt="" width="36" height="36" className="avatar" />
          <span>{post.posted_by || 'Cristian'}</span>
          {post.createdAt !== null && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={toIsoDate(post.createdAt)}>
                {formatDate(post.createdAt)}
              </time>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{readingTime(post.description)}</span>
        </div>
      </header>

      <div
        className="prose"
        dangerouslySetInnerHTML={{__html: post.description}}
      />

      {post.example_link && (
        <a
          className="resource"
          href={post.example_link}
          target="_blank"
          rel="noopener noreferrer">
          <span className="resource__label">Try it / read more</span>
          <span className="resource__host">{hostOf(post.example_link)} ↗</span>
        </a>
      )}

      <aside className="author">
        <img src={avatar} alt="" width="64" height="64" className="avatar" />
        <div>
          <p className="author__name">Cristian Nass</p>
          <p className="author__bio">
            Frontend engineer in Uppsala, Sweden, building fast and accessible
            web apps with React, TypeScript and Next.js.{' '}
            <a href="https://cristian-nass.web.app">See my portfolio ↗</a>
          </p>
        </div>
      </aside>

      {(newer || older) && (
        <nav className="pager" aria-label="More posts">
          {older ? (
            <Link to={`/posts/${older.id}`} className="pager__link">
              <span className="pager__label">← Older</span>
              <span className="pager__title">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link
              to={`/posts/${newer.id}`}
              className="pager__link pager__link--next">
              <span className="pager__label">Newer →</span>
              <span className="pager__title">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
};

export default PostPage;
