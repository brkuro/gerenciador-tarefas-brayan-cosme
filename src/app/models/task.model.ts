export type TaskPriority = 'baixa' | 'media' | 'alta';
export type TaskFilterStatus = 'todas' | 'pendentes' | 'concluidas';

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: TaskPriority;
  completed: boolean;
  createdAt: Date;
}