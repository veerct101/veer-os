import {
  Award,
  GitBranch,
  Mail,
  Orbit,
  Trophy,
  User,
} from 'lucide-react';

export const APP_META = {
  name: 'VEER.OS',
  environmentLabel: 'DEVELOPER ENVIRONMENT / V1.0',
  version: 'v1.0.0',
  promptHost: 'root@veer',
  location: 'AHMEDABAD, IN',
};

/**
 * Editorial navigation sections & module registry.
 * Order matches the horizontal tab bar below the terminal.
 */
export const OS_MODULES = [
  {
    id: 'about',
    label: 'About',
    navLabel: 'IDENTITY',
    sectionCode: '01',
    sectionHeading: 'ABOUT ME',
    path: '~/identity/about',
    command: 'about',
    icon: User,
    status: 'active',
  },
  {
    id: 'cp-stats',
    label: 'CP Analytics',
    navLabel: 'ARENA',
    sectionCode: '02',
    sectionHeading: 'THE ARENA',
    path: '~/analytics/cp',
    command: 'cp-stats',
    icon: Trophy,
    status: 'active',
  },
  {
    id: 'skills',
    label: 'Skill Universe',
    navLabel: 'STACK',
    sectionCode: '03',
    sectionHeading: 'THE STACK',
    path: '~/portfolio/skills',
    command: 'skills',
    icon: Orbit,
    status: 'active',
  },
  {
    id: 'github',
    label: 'GitHub',
    navLabel: 'OPEN SOURCE',
    sectionCode: '04',
    sectionHeading: 'OPEN SOURCE',
    path: '~/analytics/github',
    command: 'github',
    icon: GitBranch,
    status: 'active',
  },
  {
    id: 'achievements',
    label: 'Achievements',
    navLabel: 'PROOF',
    sectionCode: '05',
    sectionHeading: 'PROOF OF WORK',
    path: '~/portfolio/achievements',
    command: 'achievements',
    icon: Award,
    status: 'active',
  },
  {
    id: 'contact',
    label: 'Contact',
    navLabel: 'SIGNAL',
    sectionCode: '06',
    sectionHeading: 'SIGNAL',
    path: '~/identity/contact',
    command: 'contact',
    icon: Mail,
    status: 'active',
  },
];

export function getVisibleModules() {
  return OS_MODULES.filter((mod) => !mod.hidden);
}

export function getModuleById(id) {
  return OS_MODULES.find((mod) => mod.id === id) ?? OS_MODULES[2];
}
