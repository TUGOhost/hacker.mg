export type Stat = {
  label: string;
  value: string;
  note: string;
};

export type TimelineItem = {
  title: string;
  period: string;
  summary: string;
  highlights: string[];
};

export type WorkItem = {
  title: string;
  summary: string;
  tags: string[];
  year: string;
  link: string;
  category: '开源' | '文章' | '演讲' | '工具';
};

export type MediaItem = {
  title: string;
  summary: string;
  tags: string[];
  year: string;
  link: string;
  type: '演讲' | '采访' | '播客';
};

export const stats: Stat[] = [
  {
    label: '影响力指数',
    value: '2.4M+',
    note: '示例数据：跨社区总触达'
  },
  {
    label: '公开演讲',
    value: '38',
    note: '公开资料汇总'
  },
  {
    label: '技术文章',
    value: '56',
    note: '含研究纪要与专栏'
  },
  {
    label: '奖项/致谢',
    value: '12',
    note: '示例数据：社区与行业'
  }
];

export const timeline: TimelineItem[] = [
  {
    title: '早期探索',
    period: '2011 - 2015',
    summary: '在开源安全社区起步，聚焦协议可观测性与教育分享。',
    highlights: [
      '发起校园安全公开课，累计 10 万+ 播放量（示例数据）',
      '撰写《以防御为核心的安全入门》系列文章，强调合法性与伦理'
    ]
  },
  {
    title: '转折与方法论',
    period: '2016 - 2019',
    summary: '引入工程化实践，强调“以产品思维做安全”，推动自动化防护。',
    highlights: [
      '联合开源攻防演练平台的防御侧模块，提升靶场稳定性 30%（示例数据）',
      '在 DevSecOps 社区分享“安全左移的叙事与落地”主题演讲'
    ]
  },
  {
    title: '代表性贡献',
    period: '2020 - 2023',
    summary: '以安全倡导与供应链风险治理为中心，覆盖合规与科普。',
    highlights: [
      '发布《供应链可信度白皮书》示例版，主张开源透明与签名校验',
      '构建社区应急演练手册，帮助团队快速响应漏洞公告'
    ]
  },
  {
    title: '现阶段方向',
    period: '2024 - Now',
    summary: '专注“可解释的安全产品”与“数字安全素养”教育，推动正向影响。',
    highlights: [
      '倡导以可观测性、合规与伦理为前提的安全研究',
      '与高校及公益组织合作，扩大科普辐射面（示例数据）'
    ]
  }
];

export const works: WorkItem[] = [
  {
    title: 'Aurora Scan',
    summary: '开源的合规安全可观测工具包，强调低噪声与清晰责任边界。',
    tags: ['开源', '可观测性', '合规'],
    year: '2024',
    link: 'https://example.com/aurora-scan',
    category: '开源'
  },
  {
    title: 'Digital Safety Playbook',
    summary: '数字安全素养手册（示例），以案例化方式传递防护与伦理。',
    tags: ['教育', '安全倡导'],
    year: '2023',
    link: 'https://example.com/playbook',
    category: '文章'
  },
  {
    title: 'Supply Chain Trust Radar',
    summary: '基于签名验证与清单审计的供应链风险雷达（示例概念）。',
    tags: ['供应链', '可视化'],
    year: '2022',
    link: 'https://example.com/radar',
    category: '工具'
  },
  {
    title: 'Keynote @ DevSec Summit',
    summary: '《把防御写进产品：安全体验的叙事》主题演讲资料（示例链接）。',
    tags: ['演讲', '产品安全'],
    year: '2021',
    link: 'https://example.com/devsec-keynote',
    category: '演讲'
  }
];

export const media: MediaItem[] = [
  {
    title: 'X-Tech Conference',
    summary: '分享《可信供应链的三把钥匙》，强调透明度与协作。',
    tags: ['供应链', '大会'],
    year: '2024',
    link: 'https://example.com/x-tech-talk',
    type: '演讲'
  },
  {
    title: 'Security Voices 播客',
    summary: '对话安全与伦理的平衡，探讨教育与产品化的结合。',
    tags: ['播客', '教育'],
    year: '2023',
    link: 'https://example.com/security-voices',
    type: '播客'
  },
  {
    title: 'Open Source Journal',
    summary: '专访开源治理与社区协作的风险防范（示例内容）。',
    tags: ['开源', '治理'],
    year: '2022',
    link: 'https://example.com/os-journal',
    type: '采访'
  },
  {
    title: 'Campus Talk Series',
    summary: '高校巡回演讲《建设正向安全文化》，面向开发与产品团队。',
    tags: ['教育', '演讲'],
    year: '2021',
    link: 'https://example.com/campus-talk',
    type: '演讲'
  }
];

export const contactInfo = {
  email: 'mg@hacker.mg',
  github: 'https://github.com/mg1937',
  x: 'https://x.com/mg1937',
  blog: 'https://blog.example.com'
};

export const pgpPublicKey = `-----BEGIN PGP PUBLIC KEY BLOCK-----
Comment: Example PGP key for MG193_7

mDMEZqv0MBYJKwYBBAHaRw8BAQdA3nJc6oJ3A7nV19jT6gXBtKUmotn/v66i8B0p
Ha6KYqC0IU1HMTkzXzcgKEV4YW1wbGUgS2V5KSA8bWcuaGFja2VyQG1nPokBVAQT
AQoAPhYhBIkuPRQao6SNoz3ZwGs859DX1gkFBQJmq/QwAhsDBQkFo5qABQsJCAcC
BhUKCQgLAgQWAgMBAh4HAheAAAoJEHM859DX1gkfvtcA/1y6r4Pzlgu8I8zf/HhS
t68lcKn2pGKKarZ2dPM4E7Z2AP9Do+CrPwpp2Uo48wHw8T5QY2cLrMf3YjPq6s4p
V6kGDY24OARmq/QwEgorBgEEAZdVAQUBAQdAY6GFNb7b1HGfoXCTaWbzO2EF2/24
YfF1j+Ifa58xmyEDAQgHiH4EGBYKACYWIQSJLj0UGqOkj6M92cBrPOfQ19YJBQUC
Zqv0MAIbDAUJBqOagAAKCRBzPOfQ19YJBY6CAP9fWKUkXZi4KF51ecpq+gzjBB2f
k0KR7fMeI76tiLVSBwEAvJ/BKIBnHNPRLPkEsavdOGTC5dgGvYnP1Z6lwTKtGAc=
=zMxZ
-----END PGP PUBLIC KEY BLOCK-----`;
