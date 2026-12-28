/**
 * Technology nodes and relationship definitions for the VEER.OS Skill Universe.
 * Strictly limited to the 11 specified technologies.
 * Sizes represent relative familiarity visually without invented scores/percentages.
 */

export const SKILL_CATEGORIES = [
  { id: 'programming', label: 'Programming', color: '#f5b942' },
  { id: 'frontend', label: 'Frontend', color: '#38bdf8' },
  { id: 'backend', label: 'Backend', color: '#818cf8' },
  { id: 'database', label: 'Database', color: '#10b981' },
  { id: 'tools', label: 'Tools', color: '#e2a3ff' },
];

export const SKILL_NODES_DATA = [
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming',
    categoryId: 'programming',
    size: 'lg',
    position: { x: 420, y: 240 },
    floatDelay: 0,
    description:
      'Dynamic high-level language powering interactive browser interfaces and server-side runtimes.',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Programming',
    categoryId: 'programming',
    size: 'lg',
    position: { x: 110, y: 90 },
    floatDelay: 0.6,
    description:
      'Statically typed, compiled systems and algorithmic programming language known for fine-grained performance control.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    categoryId: 'frontend',
    size: 'lg',
    position: { x: 220, y: 280 },
    floatDelay: 0.3,
    description:
      'Component-based UI library for building declarative, stateful web interfaces in JavaScript.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    categoryId: 'frontend',
    size: 'md',
    position: { x: 60, y: 230 },
    floatDelay: 0.9,
    description:
      'Standard markup language defining the semantic structure and accessibility of web documents.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
    categoryId: 'frontend',
    size: 'md',
    position: { x: 120, y: 400 },
    floatDelay: 1.2,
    description:
      'Stylesheet language controlling layout, responsive grids, typography, and visual motion on the web.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    categoryId: 'backend',
    size: 'lg',
    position: { x: 640, y: 220 },
    floatDelay: 0.4,
    description:
      'Asynchronous event-driven JavaScript runtime built on V8 for scalable network and server applications.',
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'Backend',
    categoryId: 'backend',
    size: 'md',
    position: { x: 780, y: 340 },
    floatDelay: 1.0,
    description:
      'Minimal, flexible Node.js web framework for building REST APIs, middleware pipelines, and server routing.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    categoryId: 'database',
    size: 'md',
    position: { x: 610, y: 410 },
    floatDelay: 0.7,
    description:
      'Document-oriented NoSQL database storing flexible JSON-like BSON records with indexing and aggregation.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    categoryId: 'tools',
    size: 'md',
    position: { x: 350, y: 70 },
    floatDelay: 0.2,
    description:
      'Distributed version control system for tracking source code history, branching, and collaboration.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    categoryId: 'tools',
    size: 'md',
    position: { x: 560, y: 65 },
    floatDelay: 0.8,
    description:
      'Cloud platform built around Git for hosting repositories, pull requests, and developer collaboration.',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Tools',
    categoryId: 'tools',
    size: 'sm',
    position: { x: 800, y: 120 },
    floatDelay: 1.4,
    description:
      'Containerization platform packaging applications and their dependencies into portable, reproducible environments.',
  },
];

export const SKILL_CONNECTIONS = [
  { id: 'e-react-js', source: 'react', target: 'javascript', relation: 'Built with' },
  { id: 'e-node-js', source: 'nodejs', target: 'javascript', relation: 'Executes' },
  { id: 'e-express-node', source: 'expressjs', target: 'nodejs', relation: 'Runs on' },
  { id: 'e-mongo-node', source: 'mongodb', target: 'nodejs', relation: 'Connects with' },
  { id: 'e-mongo-express', source: 'mongodb', target: 'expressjs', relation: 'API persistence' },
  { id: 'e-git-github', source: 'git', target: 'github', relation: 'Syncs with' },
  { id: 'e-html-css', source: 'html', target: 'css', relation: 'Styled by' },
  { id: 'e-react-html', source: 'react', target: 'html', relation: 'Renders to' },
  { id: 'e-react-css', source: 'react', target: 'css', relation: 'Styled with' },
  { id: 'e-docker-node', source: 'docker', target: 'nodejs', relation: 'Containers for' },
  { id: 'e-cpp-git', source: 'cpp', target: 'git', relation: 'Versioned with' },
];

export function getSkillById(id) {
  return SKILL_NODES_DATA.find((item) => item.id === id) ?? null;
}

export function getRelatedSkills(skillId) {
  if (!skillId) return [];

  const related = [];
  for (const edge of SKILL_CONNECTIONS) {
    if (edge.source === skillId) {
      const target = getSkillById(edge.target);
      if (target) related.push({ skill: target, relation: edge.relation });
    } else if (edge.target === skillId) {
      const source = getSkillById(edge.source);
      if (source) related.push({ skill: source, relation: edge.relation });
    }
  }
  return related;
}
