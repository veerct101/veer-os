/**
 * Centralized command registry for the VEER.OS terminal.
 * Pure data + lookup helpers — completely decoupled from React components.
 *
 * Adding a new command only requires adding an entry to COMMAND_REGISTRY
 * (and handling its action in commandProcessor.js if it uses a new action type).
 */

export const COMMAND_CATEGORIES = ['Navigation', 'System', 'Fun'];

export const COMMAND_REGISTRY = [
  // System
  {
    name: 'help',
    aliases: ['?'],
    category: 'System',
    description: 'Display all available commands with short descriptions.',
    action: 'help',
  },
  {
    name: 'home',
    aliases: ['terminal'],
    category: 'System',
    description: 'Return to the main VEER.OS terminal.',
    action: 'navigate',
    target: 'terminal',
  },
  {
    name: 'clear',
    aliases: ['cls'],
    category: 'System',
    description: 'Clear terminal output.',
    action: 'clear',
  },
  {
    name: 'whoami',
    aliases: [],
    category: 'System',
    description: 'Display a short developer identity summary.',
    action: 'whoami',
  },

  // Navigation
  {
    name: 'about',
    aliases: [],
    category: 'Navigation',
    description: 'Open the About Me dashboard.',
    action: 'navigate',
    target: 'about',
  },
  {
    name: 'cp-stats',
    aliases: ['cp'],
    category: 'Navigation',
    description: 'Open the competitive programming dashboard.',
    action: 'navigate',
    target: 'cp-stats',
  },
  {
    name: 'skills',
    aliases: [],
    category: 'Navigation',
    description: 'Open the interactive Skill Universe.',
    action: 'navigate',
    target: 'skills',
  },
  {
    name: 'github',
    aliases: [],
    category: 'Navigation',
    description: 'Open the GitHub dashboard.',
    action: 'navigate',
    target: 'github',
  },
  {
    name: 'achievements',
    aliases: [],
    category: 'Navigation',
    description: 'Open the Achievement Centre.',
    action: 'navigate',
    target: 'achievements',
  },
  {
    name: 'contact',
    aliases: [],
    category: 'Navigation',
    description: 'Open the Contact section.',
    action: 'navigate',
    target: 'contact',
  },

  // Fun
  {
    name: 'random',
    aliases: ['fact'],
    category: 'Fun',
    description: 'Display a random computer science or developer fact.',
    action: 'random',
  },
  {
    name: 'matrix',
    aliases: [],
    category: 'Fun',
    description: 'Toggle the Matrix background visual mode.',
    action: 'matrix',
  },

  // Hidden Easter eggs (omitted from help & autocomplete suggestions)
  {
    name: 'coffee',
    aliases: ['brew'],
    category: 'Fun',
    description: 'Brew a virtual cup of coffee.',
    action: 'easter-egg',
    eggId: 'coffee',
    hidden: true,
  },
  {
    name: 'sudo rm -rf /',
    aliases: ['rm -rf /'],
    category: 'Fun',
    description: 'Nice try.',
    action: 'easter-egg',
    eggId: 'rm-rf',
    hidden: true,
  },
];

export function normalizeCommandInput(rawInput = '') {
  return String(rawInput).trim().replace(/\s+/g, ' ').toLowerCase();
}

export function getPublicCommands() {
  return COMMAND_REGISTRY.filter((cmd) => !cmd.hidden);
}

export function getCommandsByCategory() {
  const publicCommands = getPublicCommands();
  return COMMAND_CATEGORIES.map((category) => ({
    category,
    commands: publicCommands.filter((cmd) => cmd.category === category),
  })).filter((group) => group.commands.length > 0);
}

export function resolveCommand(rawInput) {
  const normalized = normalizeCommandInput(rawInput);
  if (!normalized) return null;

  return (
    COMMAND_REGISTRY.find(
      (cmd) =>
        cmd.name.toLowerCase() === normalized ||
        cmd.aliases.some((alias) => alias.toLowerCase() === normalized)
    ) ?? null
  );
}

export function getCommandSuggestions(rawInput, limit = 6) {
  const query = normalizeCommandInput(rawInput);
  if (!query) return [];

  const publicCommands = getPublicCommands();

  const startsWith = [];
  const includes = [];

  for (const cmd of publicCommands) {
    const nameLower = cmd.name.toLowerCase();
    const aliasMatch = cmd.aliases.some((a) => a.toLowerCase().startsWith(query));

    if (nameLower.startsWith(query) || aliasMatch) {
      startsWith.push(cmd);
    } else if (
      nameLower.includes(query) ||
      cmd.description.toLowerCase().includes(query)
    ) {
      includes.push(cmd);
    }
  }

  return [...startsWith, ...includes].slice(0, limit);
}

export function findClosestCommand(rawInput) {
  const query = normalizeCommandInput(rawInput);
  if (!query) return null;

  const publicCommands = getPublicCommands();
  const token = query.split(' ')[0];

  const candidate = publicCommands.find((cmd) => {
    const name = cmd.name.toLowerCase();
    return (
      name.startsWith(token.slice(0, 2)) ||
      name.includes(token) ||
      token.includes(name)
    );
  });

  return candidate ? candidate.name : null;
}
