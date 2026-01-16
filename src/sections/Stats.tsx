import type { Stat } from '../data/content';

type Props = {
  items: Stat[];
};

const Stats = ({ items }: Props) => (
  <section id="stats" data-section className="section stats">
    <div className="section__header">
      <p className="eyebrow">公开资料汇总</p>
      <h2>影响力与贡献</h2>
      <p className="section__lede">数据为示例或汇总公开资料，突出持续的正向影响。</p>
    </div>
    <div className="stats__grid">
      {items.map((stat) => (
        <div key={stat.label} className="card stat-card">
          <p className="stat-card__label">{stat.label}</p>
          <p className="stat-card__value">{stat.value}</p>
          <p className="stat-card__note">{stat.note}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Stats;
