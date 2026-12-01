import {useMemo} from 'react';
import {useSearchParams} from 'react-router-dom';
import useDataBlogStore from '../store/useDataBlogStore';
import PostCard from '../components/PostCard';
import useDocumentTitle from '../hooks/useDocumentTitle';
import cristianCutout from '../assets/img/cristian-cutout.webp';

const ALL = 'All';

const BlogPage = () => {
  const {dataBlog, loading, loaded, error, setDataBlog} = useDataBlogStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const active = searchParams.get('category') ?? ALL;
  useDocumentTitle();

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    dataBlog.forEach((p) =>
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1)
    );
    return [
      [ALL, dataBlog.length] as const,
      ...[...counts.entries()].sort((a, b) => a[0].localeCompare(b[0])),
    ];
  }, [dataBlog]);

  const posts =
    active === ALL ? dataBlog : dataBlog.filter((p) => p.category === active);

  const selectCategory = (category: string) =>
    setSearchParams(category === ALL ? {} : {category}, {replace: true});

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <p className="eyebrow">Cristian Nass — Blog</p>
            <h1 className="hero__title">
              Notes from <span className="accent">15+ years</span> on the web.
            </h1>
            <p className="hero__lead">
              Short notes on HTML, CSS, JavaScript and the tools I use every
              day: written down so I remember them, shared in case they help
              you too.
            </p>
          </div>
          <figure className="hero__portrait">
            <img
              src={cristianCutout}
              alt="Illustration of Cristian Nass with his arms crossed"
              width="356"
              height="842"
            />
          </figure>
        </div>
      </section>

      <section className="container posts" aria-labelledby="posts-heading">
        <div className="posts__header">
          <h2 id="posts-heading" className="posts__heading">
            Latest notes
          </h2>
          {loaded && categories.length > 2 && (
            <div className="filters" role="group" aria-label="Filter by category">
              {categories.map(([name, count]) => (
                <button
                  key={name}
                  type="button"
                  className="filter"
                  aria-pressed={active === name}
                  onClick={() => selectCategory(name)}>
                  {name}
                  <span className="filter__count">{count}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {loading && (
          <div className="post-grid" aria-busy="true" aria-label="Loading posts">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="post-card post-card--skeleton" />
            ))}
          </div>
        )}

        {error && (
          <div className="notice" role="alert">
            <p>{error}</p>
            <button type="button" className="button" onClick={setDataBlog}>
              Try again
            </button>
          </div>
        )}

        {loaded && posts.length === 0 && (
          <div className="notice">
            <p>No posts in this category yet.</p>
          </div>
        )}

        {loaded && posts.length > 0 && (
          <div className="post-grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default BlogPage;
