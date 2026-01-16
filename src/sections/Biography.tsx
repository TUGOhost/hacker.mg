import type { TimelineItem } from '../data/content';

type Props = {
  items: TimelineItem[];
};

const Biography = ({ items }: Props) => (
  <section id="biography" data-section className="section">
    <div className="section__header">
      <p className="eyebrow">Biography</p>
      <h2>传记：从倡导到产品化</h2>
      <p className="section__lede">
        聚焦合法合规的安全研究、产品化落地与教育普及，保持长期主义的技术叙事。
      </p>
    </div>
    <div className="timeline">
      {items.map((item, index) => (
        <div key={item.title} className="timeline__item">
          <div className="timeline__marker">
            <span className="timeline__dot" />
            <span className="timeline__line" />
          </div>
          <div className="timeline__body">
            <div className="timeline__meta">
              <p className="timeline__period">{item.period}</p>
              <p className="timeline__index">#{index + 1}</p>
            </div>
            <h3>{item.title}</h3>
            <p className="timeline__summary">{item.summary}</p>
            <ul className="timeline__list">
              {item.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Biography;
