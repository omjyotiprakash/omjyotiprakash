/* Everything the home page shows that isn't already in site.ts lives here.
   Edit freely — add socials, swap roles, change images. */

export const profile = {
  /* Drop your own files into /public/images with these names.
     Until they exist, a neutral banner and your initials are shown. */
  /* Hero banner: NASA/JWST "Cosmic Cliffs" (public domain). Leave '' for the animated code-editor banner. */
  banner: '/images/banner.jpg',
  /* Which part of the banner stays visible when it is cropped (CSS object-position). */
  bannerPosition: 'center 35%',
  avatar: '/images/avatar.jpg',
  initials: 'OJP',

  displayName: 'Om Jyoti Prakash',
  status: 'Open to work',
  primaryRole: 'Full Stack Developer',
  /* The word that cycles after "&" in the hero. */
  rotatingRoles: ['Software Engineer', 'AI Integrator', 'Problem Solver', 'MERN Builder'],
  tagline: 'I build software that makes complex things feel simple.',

  githubUsername: 'omjyotiprakash',

  /* Icon row under the hero + "Elsewhere" in the footer.
     Supported `icon` values: github, linkedin, x, youtube, instagram, medium, email. */
  socials: [
    { label: 'GitHub', icon: 'github', href: 'https://github.com/omjyotiprakash' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com/in/omjyotiprakash' },
    { label: 'Email', icon: 'email', href: 'mailto:omjyotiprakash4@gmail.com' },
  ] as { label: string; icon: SocialIcon; href: string }[],

  /* Scrolling "Tech Stack" strip. `slug` is a https://simpleicons.org slug;
     `invertInDark` flips black logos to white on the dark theme. */
  techStack: [
    { name: 'React', slug: 'react' },
    { name: 'TypeScript', slug: 'typescript' },
    { name: 'JavaScript', slug: 'javascript' },
    { name: 'Node.js', slug: 'nodedotjs' },
    { name: 'Express.js', slug: 'express', invertInDark: true },
    { name: 'MongoDB', slug: 'mongodb' },
    { name: 'Tailwind CSS', slug: 'tailwindcss' },
    { name: 'MySQL', slug: 'mysql' },
    { name: 'Git', slug: 'git' },
    { name: 'Vite', slug: 'vite' },
  ],

  /* "Tools — What I make things in" */
  tools: [
    { name: 'GitHub', slug: 'github', invertInDark: true },
    { name: 'Git', slug: 'git' },
    { name: 'Postman', slug: 'postman' },
    { name: 'Vercel', slug: 'vercel', invertInDark: true },
    { name: 'Render', slug: 'render', invertInDark: true },
    { name: 'MongoDB Atlas', slug: 'mongodb' },
    { name: 'Vite', slug: 'vite' },
    { name: 'Notion', slug: 'notion', invertInDark: true },
  ],

  /* Link-card groups near the bottom of the home page. */
  linkGroups: [
    {
      title: 'Development',
      links: [
        { title: 'Engineering', description: 'How I think about architecture, trade-offs and systems.', to: '/engineering' },
        { title: 'Lab', description: 'Interactive tools and experiments built along the way.', to: '/lab' },
        { title: 'Uses', description: 'Editor, hardware and software I use to get work done.', to: '/uses' },
      ],
    },
    {
      title: 'Personal',
      links: [
        { title: 'About', description: 'The longer story — education, journey and values.', to: '/about' },
        { title: 'Now', description: 'What I am learning, reading and exploring right now.', to: '/now' },
      ],
    },
  ],
}

export type SocialIcon = 'github' | 'linkedin' | 'x' | 'youtube' | 'instagram' | 'medium' | 'email'

export const simpleIcon = (slug: string) => `https://cdn.simpleicons.org/${slug}`
