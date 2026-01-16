import { marked } from 'marked';

export type ParsedPost = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  html: string;
};

const frontMatterPattern = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;

const parseFrontMatter = (raw: string) => {
  const match = raw.match(frontMatterPattern);
  if (!match) {
    return { data: {} as Record<string, string | string[]>, content: raw };
  }

  const [, header, body] = match;
  const data = header.split('\n').reduce<Record<string, string | string[]>>((acc, line) => {
    const [key, ...rest] = line.split(':');
    const value = rest.join(':').trim();
    if (value.startsWith('[') && value.endsWith(']')) {
      acc[key.trim()] = value
        .replace(/[\[\]\s]/g, '')
        .split(',')
        .filter(Boolean);
    } else {
      acc[key.trim()] = value.replace(/^"|"$/g, '');
    }
    return acc;
  }, {});

  return { data, content: body.trim() };
};

const slugify = (input: string) =>
  input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

const buildExcerpt = (content: string) => {
  const firstParagraph = content.split('\n\n')[0] ?? '';
  return firstParagraph.replace(/[#>*`]/g, '').slice(0, 180);
};

export const parseMarkdown = (raw: string, filename: string): ParsedPost => {
  const { data, content } = parseFrontMatter(raw);
  const title = (data.title as string) || filename;
  const date = (data.date as string) || '';
  const tags = (data.tags as string[]) || [];
  const summary = (data.summary as string) || buildExcerpt(content);

  marked.setOptions({
    breaks: true
  });

  const html = marked.parse(content) as string;

  return {
    slug: slugify(title || filename),
    title,
    date,
    tags,
    summary,
    html
  };
};
