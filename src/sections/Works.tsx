import type { WorkItem } from '../data/content';

type Props = {
  items: WorkItem[];
};

const Works = ({ items }: Props) => (
  <section id="works" data-section className="section">
    <div className="section__header">
      <p className="eyebrow">Works & Research</p>
      <h2>作品与研究</h2>
      <p className="section__lede">示例项目与公开成果，强调透明、防御与教育。</p>
    </div>
    <div className="grid grid--3">
      {items.map((work) => (
        <div key={work.title} className="card work-card">
          <div className="work-card__meta">
            <span className="pill">{work.category}</span>
            <span className="pill pill--ghost">{work.year}</span>
          </div>
          <h3>{work.title}</h3>
          <p className="muted">{work.summary}</p>
          <div className="tags">
            {work.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
          <a className="btn btn-inline" href={work.link} target="_blank" rel="noreferrer">
            查看详情 ↗
          </a>
        </div>
      ))}
    </div>
  </section>
);

export default Works;
