
export enum InternStatus {
  PENDING = 'PENDING',
  VALIDATED = 'VALIDATED',
  ONBOARDING = 'ONBOARDING',
  ACTIVE = 'ACTIVE',
  EVALUATION = 'EVALUATION',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED'
}

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
  category: 'IT' | 'ADMIN' | 'SOCIAL' | 'TECHNICAL';
}

export interface Intern {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  school: string;
  role: string;
  startDate: string;
  endDate: string;
  status: InternStatus;
  tutor?: string;
  onboardingTasks: Task[];
  conventionText?: string;
  evaluationComment?: string;
  evaluationScore?: number;
}

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  timestamp: Date;
}
