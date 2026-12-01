export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  /** Short line above the title: where or for whom it was built. */
  context: string;
  /** Letters shown on the placeholder panel while there is no screenshot. */
  monogram: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
  /**
   * Screenshot, imported from src/assets/images (e.g.
   * `import gameDesign from '../assets/images/game-design.webp'`).
   * Leave undefined to show the placeholder panel.
   */
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    id: 'uu-game-design',
    title: 'Department of Game Design web app',
    context: 'Uppsala University · 2024–2025',
    monogram: 'GD',
    // TODO: say what the app is for and who uses it (students? staff?).
    description:
      'A full-stack web application for the Department of Game Design, built in a collaborative team. A responsive Next.js front-end with a Storybook-driven component library, backed by Supabase for authentication, real-time data and the database.',
    stack: ['Next.js', 'Supabase', 'Storybook', 'Tailwind CSS', 'shadcn/ui'],
    // TODO: add a live URL and/or repo link if they can be shared publicly.
    links: [],
    // TODO: add a screenshot (image + imageAlt).
  },
  {
    id: 'react-form-builder',
    title: 'React Form Builder',
    context: 'Open source',
    monogram: 'FB',
    // TODO: check this against what the repo actually implements (the README
    // is the original code-test brief) and add any detail worth showing.
    description:
      'A single-page form builder: compose forms from sections of common fields such as inputs, selects and radio buttons, then fill them in and submit the result as structured data.',
    stack: ['React', 'TypeScript', 'MUI', 'React Hook Form', 'Zustand'],
    links: [
      {
        label: 'Code',
        href: 'https://github.com/Cristian-Nass/react-form-builder',
      },
      // TODO: add a live demo link if one gets deployed.
    ],
    // TODO: add a screenshot (image + imageAlt).
  },
  {
    id: 'blog',
    title: 'Developer blog',
    context: 'Personal project',
    monogram: 'CN',
    description:
      'A blog about web fundamentals, with a category filter and a page for every post. Posts live in Firestore, including a nine-part series on semantic HTML.',
    stack: ['React', 'TypeScript', 'Vite', 'Firebase', 'Zustand'],
    links: [
      {label: 'Live site', href: 'https://cristian-blog.web.app'},
      {
        label: 'Code',
        href: 'https://github.com/Cristian-Nass/cristian-nass-personal-web-site/tree/master/cristian-blog',
      },
    ],
    // TODO: add a screenshot (image + imageAlt).
  },
];
