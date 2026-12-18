import { computed, signal } from '@angular/core';
import { Task, TaskFilterStatus } from '../models/task.model';

const INITIAL_TASKS: Task[] = [
  {
    id: 1,
    title: 'Configurar projeto Angular Standalone com Tailwind CSS v4',
    description: 'Reaproveitar o Design System Brkuro UI criado na Semana 4.',
    priority: 'alta',
    completed: true,
    createdAt: new Date()
  },
  {
    id: 2,
    title: 'Implementar comunicação entre componentes com @Input e @Output',
    description: 'Modularizar formulário, filtros e cards de tarefa com responsabilidade única.',
    priority: 'media',
    completed: false,
    createdAt: new Date()
  },
  {
    id: 3,
    title: 'Gravar vídeo de demonstração da Semana 5',
    description: 'Explicar funcionalidades, uso de Signals, rotas e visão única no código em até 5 minutos.',
    priority: 'alta',
    completed: false,
    createdAt: new Date()
  }
];

export const tasksSignal = signal<Task[]>(INITIAL_TASKS);
export const filterSignal = signal<TaskFilterStatus>('todas');

export const filteredTasksSignal = computed(() => {
  const filter = filterSignal();
  const tasks = tasksSignal();
  if (filter === 'pendentes') return tasks.filter(t => !t.completed);
  if (filter === 'concluidas') return tasks.filter(t => t.completed);
  return tasks;
});

export const completedCountSignal = computed(() =>
  tasksSignal().filter(t => t.completed).length
);