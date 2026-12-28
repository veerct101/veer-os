import { getRandomDevFact } from '../data/devFacts.js';
import { getModuleById } from '../data/modules.js';
import {
  findClosestCommand,
  getCommandsByCategory,
  normalizeCommandInput,
  resolveCommand,
} from './commandRegistry.js';

/**
 * Pure command execution engine for VEER.OS.
 * Takes raw user input + lightweight runtime context and returns a structured
 * result object containing output lines and any UI side-effect instruction.
 */
export function processCommand(rawInput, context = {}) {
  const { matrixEnabled = false, lastFact = null } = context;
  const trimmed = String(rawInput ?? '').trim();
  const normalized = normalizeCommandInput(trimmed);

  if (!normalized) {
    return {
      command: '',
      status: 'noop',
      lines: [],
    };
  }

  const entry = resolveCommand(normalized);

  if (!entry) {
    const suggestion = findClosestCommand(normalized);
    const lines = [
      {
        type: 'error',
        text: `Command not found: "${trimmed}".`,
      },
    ];

    if (suggestion) {
      lines.push({
        type: 'info',
        text: `Did you mean "${suggestion}"? Type "help" to view all commands.`,
      });
    } else {
      lines.push({
        type: 'muted',
        text: 'Type "help" to see all available commands or use the Command Explorer.',
      });
    }

    return {
      command: trimmed,
      status: 'error',
      lines,
    };
  }

  switch (entry.action) {
    case 'help':
      return {
        command: trimmed,
        status: 'ok',
        kind: 'help',
        groups: getCommandsByCategory(),
        lines: [
          {
            type: 'muted',
            text: 'Tip: Use Tab to autocomplete, ↑/↓ for history or suggestions, and click any command in the Explorer.',
          },
        ],
      };

    case 'clear':
      return {
        command: trimmed,
        status: 'ok',
        lines: [],
        effect: { kind: 'clear' },
      };

    case 'navigate': {
      const targetModule = getModuleById(entry.target);
      const isTerminal = entry.target === 'terminal';

      const lines = isTerminal
        ? [
            {
              type: 'success',
              text: 'Focused main VEER.OS terminal workspace.',
            },
          ]
        : [
            {
              type: 'success',
              text: `Launching ${targetModule.label} (${targetModule.path})...`,
            },
          ];

      return {
        command: trimmed,
        status: 'ok',
        lines,
        effect: { kind: 'navigate', target: entry.target },
      };
    }

    case 'whoami':
      return {
        command: trimmed,
        status: 'ok',
        kind: 'whoami',
        lines: [
          {
            type: 'accent',
            text: 'VEER.OS — Interactive Developer Portfolio Environment',
          },
          {
            type: 'text',
            text: 'Version: Developer Environment v1.0',
          },
          {
            type: 'text',
            text: 'Role: Personal operating system shell for projects, skills, GitHub activity, and competitive programming analytics.',
          },
          {
            type: 'muted',
            text: 'Owner bio, handles, and verified credentials will populate once configured in the About module.',
          },
        ],
      };

    case 'random': {
      const fact = getRandomDevFact(lastFact);
      return {
        command: trimmed,
        status: 'ok',
        lastFact: fact,
        lines: [
          {
            type: 'info',
            text: 'Developer Fact:',
          },
          {
            type: 'text',
            text: fact,
          },
        ],
      };
    }

    case 'matrix': {
      const nextState = !matrixEnabled;
      return {
        command: trimmed,
        status: 'ok',
        lines: [
          {
            type: nextState ? 'accent' : 'info',
            text: nextState
              ? 'Matrix visual mode enabled. Run "matrix" again to disable.'
              : 'Matrix visual mode disabled.',
          },
        ],
        effect: { kind: 'toggleMatrix', value: nextState },
      };
    }

    case 'easter-egg':
      return handleEasterEgg(entry.eggId, trimmed);

    default:
      return {
        command: trimmed,
        status: 'error',
        lines: [
          {
            type: 'error',
            text: `No handler registered for command "${entry.name}".`,
          },
        ],
      };
  }
}

function handleEasterEgg(eggId, trimmed) {
  if (eggId === 'coffee') {
    return {
      command: trimmed,
      status: 'ok',
      lines: [
        {
          type: 'warning',
          text: 'HTTP 418: I’m a teapot — unable to brew coffee inside a browser terminal.',
        },
        {
          type: 'muted',
          text: 'Easter egg discovered! Keep exploring.',
        },
      ],
    };
  }

  if (eggId === 'rm-rf') {
    return {
      command: trimmed,
      status: 'warning',
      lines: [
        {
          type: 'error',
          text: 'Permission denied: VEER.OS filesystem protection is active.',
        },
        {
          type: 'muted',
          text: 'Easter egg discovered! No files were harmed.',
        },
      ],
    };
  }

  return {
    command: trimmed,
    status: 'ok',
    lines: [{ type: 'accent', text: 'Hidden command executed.' }],
  };
}
