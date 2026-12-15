import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import starlightLinksValidator from 'starlight-links-validator';
import syllabus from './src/data/syllabus.json' with { type: 'json' };

// The sidebar is generated from syllabus.json: a topic appears as soon as it has a "slug".
const subjects = syllabus.map((subject) => ({
  label: `${subject.title}${subject.code === 'Web' ? '' : ` (${subject.code})`}`,
  items: [
    { label: 'সূচিপত্র', slug: subject.id },
    ...subject.units
      .flatMap((unit) => unit.topics)
      .filter((topic) => topic.slug)
      .map((topic) => ({ label: topic.title, slug: topic.slug })),
  ],
}));

export default defineConfig({
  site: 'https://arindamh01.github.io',
  base: '/class-book',
  trailingSlash: 'always',
  integrations: [
    mermaid({ theme: 'default', autoTheme: true, enableLog: false }), // must come before starlight
    starlight({
      title: 'Class Book',
      description: 'বাংলায় সহজ ব্যাখ্যা: Fundamentals of IT, Linux, DBMS, HTML, CSS আর JavaScript।',
      locales: { root: { label: 'বাংলা', lang: 'bn' } },
      customCss: ['@fontsource-variable/noto-sans-bengali', './src/styles/custom.css'],
      lastUpdated: true,
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/arindamh01/class-book' }],
      plugins: [starlightLinksValidator()],
      sidebar: [
        { label: 'শুরু', slug: 'index' },
        ...subjects,
        { label: 'Glossary', slug: 'glossary' },
        { label: "What's new", slug: 'whats-new' },
      ],
    }),
  ],
});
