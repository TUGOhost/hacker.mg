import { useMemo, useState } from 'react';
import { parseMarkdown, type ParsedPost } from '../utils/markdown';

const postsRaw = import.meta.glob('../../content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
});

const Posts = () => {
  const posts = useMemo<ParsedPost[]>(() => {
    return Object.entries(postsRaw).map(([path, content]) =>
      parseMarkdown(content as string, path.split('/').pop() ?? 'post')
    );
  }, []);

  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const activePost = posts.find((p) => p.slug === activeSlug) ?? null;

  return (
    <section id="posts" data-section className="section">
      <div className="section__header">
        <p className="eyebrow">Insights</p>
        <h2>文章与见解（Markdown）</h2>
        <p className="section__lede">静态 Markdown 驱动，可在 content/posts 中增删。</p>
      </div>
      <div className="grid grid--2">
        {posts.map((post) => (
          <article key={post.slug} className="card post-card">
            <div className="post-card__meta">
              <span className="pill">{post.date}</span>
              <span className="pill pill--ghost">{post.tags.join(' · ')}</span>
            </div>
            <h3>{post.title}</h3>
            <p className="muted">{post.summary}</p>
            <button type="button" className="btn btn-inline" onClick={() => setActiveSlug(post.slug)}>
              阅读详情
            </button>
          </article>
        ))}
      </div>

      {activePost ? (
        <div className="post-modal" role="dialog" aria-modal="true">
          <div className="post-modal__body">
            <div className="post-modal__head">
              <div>
                <p className="eyebrow">{activePost.date}</p>
                <h3>{activePost.title}</h3>
              </div>
              <button
                type="button"
                aria-label="关闭"
                className="btn btn-ghost"
                onClick={() => setActiveSlug(null)}
              >
                关闭
              </button>
            </div>
            <div className="post-modal__tags">
              {activePost.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            <div
              className="post-modal__content"
              dangerouslySetInnerHTML={{ __html: activePost.html }}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default Posts;
