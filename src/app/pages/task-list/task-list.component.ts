import { Component } from '@angular/core';
import { Task, TaskFilterStatus } from '../../models/task.model';
import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { TaskFilterComponent } from '../../components/task-filter/task-filter.component';
import { TaskItemComponent } from '../../components/task-item/task-item.component';
import {
  completedCountSignal,
  filterSignal,
  filteredTasksSignal,
  tasksSignal
} from '../../state/task.store';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskFormComponent, TaskFilterComponent, TaskItemComponent],
  template: `
    <div class="space-y-6">
      <div class="space-y-1">
        <h1 class="text-2xl sm:text-3xl font-bold text-white tracking-tight">Gerenciador de Tarefas</h1>
        <p class="text-sm text-slate-400">Organize suas entregas acadêmicas e da Asimov Jr. com reatividade via Signals.</p>
      </div>

      <app-task-form (taskCreated)="addTask($event)" />

      <app-task-filter
        [currentFilter]="currentFilter()"
        [totalCount]="allTasks().length"
        [completedCount]="completedCount()"
        (filterChange)="setFilter($event)"
      />

      <section class="space-y-3" aria-label="Lista de Tarefas">
        @if (filteredTasks().length === 0) {
          <div class="ds-card text-center py-10 border-dashed">
            <p class="text-slate-400 text-sm">Nenhuma tarefa encontrada para este filtro.</p>
          </div>
        } @else {
          @for (task of filteredTasks(); track task.id) {
            <app-task-item
              [task]="task"
              (toggleComplete)="toggleTask($event)"
              (deleteTask)="removeTask($event)"
            />
          }
        }
      </section>
    </div>
  `
})
export class TaskListComponent {
  allTasks = tasksSignal;
  currentFilter = filterSignal;
  filteredTasks = filteredTasksSignal;
  completedCount = completedCountSignal;

  addTask(newTaskData: Omit<Task, 'id' | 'completed' | 'createdAt'>): void {
    const newTask: Task = {
      ...newTaskData,
      id: Date.now(),
      completed: false,
      createdAt: new Date()
    };
    this.allTasks.update(tasks => [newTask, ...tasks]);
  }

  toggleTask(id: number): void {
    this.allTasks.update(tasks =>
      tasks.map(task => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  }

  removeTask(id: number): void {
    this.allTasks.update(tasks => tasks.filter(task => task.id !== id));
  }

  setFilter(status: TaskFilterStatus): void {
    this.currentFilter.set(status);
  }
}