/**
 * Technology nodes, relationship definitions, concepts, and soft skills
 * for the VEER.OS Skill Universe.
 */

export const SKILL_CATEGORIES = [
  { id: 'languages', label: 'Languages', color: '#f5b942' },
  { id: 'frontend', label: 'Frontend', color: '#38bdf8' },
  { id: 'backend', label: 'Backend', color: '#818cf8' },
  { id: 'database', label: 'Database & Caching', color: '#10b981' },
  { id: 'tools', label: 'Tools', color: '#e2a3ff' },
];

export const SKILL_NODES_DATA = [
  {
    id: 'c',
    name: 'C',
    category: 'Languages',
    categoryId: 'languages',
    size: 'md',
    position: { x: 40, y: 150 },
    floatDelay: 0.4,
    description:
      'Procedural systems programming language foundational to operating systems, memory management, and low-level computing.',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Languages',
    categoryId: 'languages',
    size: 'lg',
    position: { x: 165, y: 80 },
    floatDelay: 0.6,
    description:
      'Statically typed, compiled language used for competitive programming, data structures, and object-oriented systems.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    categoryId: 'languages',
    size: 'lg',
    position: { x: 420, y: 220 },
    floatDelay: 0,
    description:
      'Dynamic high-level language powering interactive browser interfaces and server-side Node.js runtimes.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    categoryId: 'frontend',
    size: 'md',
    position: { x: 65, y: 285 },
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
    position: { x: 160, y: 405 },
    floatDelay: 1.2,
    description:
      'Stylesheet language controlling layout, responsive grids, typography, and visual motion on the web.',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    categoryId: 'frontend',
    size: 'lg',
    position: { x: 240, y: 265 },
    floatDelay: 0.3,
    description:
      'Component-based UI library for building declarative, stateful web interfaces in JavaScript.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    categoryId: 'backend',
    size: 'lg',
    position: { x: 635, y: 205 },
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
    position: { x: 785, y: 315 },
    floatDelay: 1.0,
    description:
      'Minimal, flexible Node.js web framework for building REST APIs, middleware pipelines, and server routing.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database & Caching',
    categoryId: 'database',
    size: 'md',
    position: { x: 560, y: 395 },
    floatDelay: 0.7,
    description:
      'Document-oriented NoSQL database storing flexible JSON-like BSON records with indexing and aggregation.',
  },
  {
    id: 'sqlplus',
    name: 'SQL*Plus',
    category: 'Database & Caching',
    categoryId: 'database',
    size: 'sm',
    position: { x: 390, y: 415 },
    floatDelay: 1.1,
    description:
      'Command-line SQL interface for querying relational schemas, PL/SQL blocks, and database management.',
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'Database & Caching',
    categoryId: 'database',
    size: 'md',
    position: { x: 750, y: 430 },
    floatDelay: 0.5,
    description:
      'In-memory key-value data store used for low-latency caching, session storage, and fast backend workflows.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    categoryId: 'tools',
    size: 'md',
    position: { x: 370, y: 70 },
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
    position: { x: 580, y: 65 },
    floatDelay: 0.8,
    description:
      'Cloud platform built around Git for hosting repositories, pull requests, and developer collaboration.',
  },
];

export const SKILL_CONNECTIONS = [
  { id: 'e-c-cpp', source: 'c', target: 'cpp', relation: 'Foundation for' },
  { id: 'e-cpp-git', source: 'cpp', target: 'git', relation: 'Versioned with' },
  { id: 'e-git-github', source: 'git', target: 'github', relation: 'Syncs with' },
  { id: 'e-react-js', source: 'react', target: 'javascript', relation: 'Built with' },
  { id: 'e-react-html', source: 'react', target: 'html', relation: 'Renders to' },
  { id: 'e-react-css', source: 'react', target: 'css', relation: 'Styled with' },
  { id: 'e-html-css', source: 'html', target: 'css', relation: 'Styled by' },
  { id: 'e-node-js', source: 'nodejs', target: 'javascript', relation: 'Executes' },
  { id: 'e-express-node', source: 'expressjs', target: 'nodejs', relation: 'Runs on' },
  { id: 'e-mongo-node', source: 'mongodb', target: 'nodejs', relation: 'Connects with' },
  { id: 'e-mongo-express', source: 'mongodb', target: 'expressjs', relation: 'API persistence' },
  { id: 'e-redis-node', source: 'redis', target: 'nodejs', relation: 'Caches for' },
  { id: 'e-redis-express', source: 'redis', target: 'expressjs', relation: 'Session & cache' },
];

export const CORE_CONCEPTS = [
  'Data Structures and Algorithms',
  'Object Oriented Programming',
  'Operating System',
  'Database Management System',
];

export const SOFT_SKILLS = [
  'Problem Solving',
  'Teamwork',
  'Leadership',
  'Time Management',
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
