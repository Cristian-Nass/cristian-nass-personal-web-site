import {Link} from 'react-router-dom';
import type {DataBlogType} from '../store/useDataBlogStore';
import {excerpt, formatDate, readingTime, toIsoDate} from '../utils/format';

const PostCard = ({post}: {post: DataBlogType}) => (
  <article className="post-card">
    <Link to={`/posts/${post.id}`} className="post-card__link">
      <div className="post-card__meta">
        <span className="chip">{post.category}</span>
        {post.createdAt !== null && (
          <time dateTime={toIsoDate(post.createdAt)}>
            {formatDate(post.createdAt)}
          </time>
        )}
        <span aria-hidden="true">·</span>
        <span>{readingTime(post.description)}</span>
      </div>
      <h2 className="post-card__title">{post.title}</h2>
      <p className="post-card__excerpt">{excerpt(post.description)}</p>
      <span className="post-card__more">
        Read note <span aria-hidden="true">→</span>
      </span>
    </Link>
  </article>
);

export default PostCard;
