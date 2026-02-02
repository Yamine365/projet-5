
import { Intern, InternStatus } from './types';

export const mockInterns: Intern[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Lemoine',
    email: 'sarah.l@student.fr',
    school: 'HEC Paris',
    role: 'Assistant Marketing',
    startDate: '2024-06-01',
    endDate: '2024-12-01',
    status: InternStatus.VALIDATED,
    onboardingTasks: []
  },
  {
    id: '2',
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'j.dupont@insat.tn',
    school: 'INSAT',
    role: 'Développeur Fullstack',
    startDate: '2024-07-15',
    endDate: '2025-01-15',
    status: InternStatus.PENDING,
    onboardingTasks: []
  },
  {
    id: '3',
    firstName: 'Amélie',
    lastName: 'Poulain',
    email: 'amelie.p@sorbonne.fr',
    school: 'Sorbonne',
    role: 'Chargée de Com',
    startDate: '2024-05-01',
    endDate: '2024-11-01',
    status: InternStatus.ACTIVE,
    tutor: 'Pierre Durand',
    onboardingTasks: [
      { id: 't1', title: 'Récupérer badge accès', category: 'ADMIN', isCompleted: true },
      { id: 't2', title: 'Configuration compte Slack', category: 'IT', isCompleted: true },
      { id: 't3', title: 'Briefing projet initial', category: 'TECHNICAL', isCompleted: false },
    ]
  }
];
