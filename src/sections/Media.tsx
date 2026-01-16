import { useMemo, useState } from 'react';
import type { MediaItem } from '../data/content';

type Props = {
  items: MediaItem[];
};

const Media = ({ items }: Props) => {
  const [filter, setFilter] = useState('全部');

  const filters = useMemo(() => {
    const base = new Set<string>(['全部']);
    items.forEach((item) => {
      base.add(item.type);
      item.tags.forEach((tag) => base.add(tag));
    });
    return Array.from(base);
  }, [items]);

  const filtered = filter === '全部'
    ? items
    : items.filter((item) => item.tags.includes(filter) || item.type === filter);

  return (
    <section id="media" data-section className="section">
      <div className="section__header">
        <p className="eyebrow">Media & Talks</p>
        <h2>媒体与演讲</h2>
        <p className="section__lede">筛选标签查看不同场景的公开输出与观点。</p>
        <div className="filters" role="listbox" aria-label="筛选媒体条目">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={`pill ${filter === item ? 'pill--active' : 'pill--ghost'}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid--2">
        {filtered.map((media) => (
          <article key={media.title} className="card media-card">
            <div className="media-card__meta">
              <span className="pill">{media.type}</span>
              <span className="pill pill--ghost">{media.year}</span>
            </div>
            <h3>{media.title}</h3>
            <p className="muted">{media.summary}</p>
            <div className="tags">
              {media.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            <a className="btn btn-inline" href={media.link} target="_blank" rel="noreferrer">
              查看链接 ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Media;
