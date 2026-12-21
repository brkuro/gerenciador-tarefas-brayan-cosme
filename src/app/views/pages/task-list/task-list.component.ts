import { Component, inject } from '@angular/core';
import { TaskFilterComponent } from '../../components/task-filter/task-filter.component';
import { CreateTaskPayload, TaskFormComponent } from '../../components/task-form/task-form.component';
import { TaskItemComponent } from '../../components/task-item/task-item.component';
import { TaskFilter, TaskService } from '../../../models/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskFormComponent, TaskFilterComponent, TaskItemComponent],
  template: `
    <div class="space-y-6">
      <section class="grid grid-cols-3 gap-4">
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <p class="text-xs text-slate-400">Total</p>
          <p class="text-2xl font-bold text-slate-100">{{ taskService.totalCount() }}</p>
        </div>
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <p class="text-xs text-slate-400">Pendentes</p>
          <p class="text-2xl font-bold text-amber-400">{{ taskService.pendingCount() }}</p>
        </div>
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <p class="text-xs text-slate-400">Concluídas</p>
          <p class="text-2xl font-bold text-emerald-400">{{ taskService.completedCount() }}</p>
        </div>
      </section>

      <app-task-form (taskCreated)="onTaskCreated($event)" />


      <div class="flex flex-wrap items-center justify-between gap-3">
  <app-task-filter
    [currentFilter]="taskService.filter()"
    (filterChange)="onFilterChange($event)"
  />

  <button
    type="button"
    (click)="taskService.importFromApi(5)"
    [disabled]="taskService.isLoading()"
    class="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 disabled:opacity-50 text-xs font-medium text-slate-200 transition"
  >
    @if (taskService.isLoading()) {
      Importando...
    } @else {
      ↓ Importar 5 tarefas (API)
    }
  </button>
</div>

@if (taskService.apiError(); as error) {
  <div class="p-3 rounded-lg bg-rose-500/10 border border-rose-500/40 text-xs text-rose-300">
    {{ error }}
  </div>
}

      <section class="space-y-3">
        @for (task of taskService.filteredTasks(); track task.id) {
          <app-task-item
            [task]="task"
            [overdue]="taskService.isOverdue(task)"
            (toggle)="taskService.toggleTask($event)"
            (remove)="taskService.deleteTask($event)"
          />
        } @empty {
          <div class="text-center py-10 border border-dashed border-slate-800 rounded-xl text-slate-500 text-sm">
            Nenhuma tarefa encontrada para este filtro.
          </div>
        }
      </section>
    </div>
  `,
})
export class TaskListComponent {
  protected readonly taskService = inject(TaskService);

  onTaskCreated(payload: CreateTaskPayload): void {
    this.taskService.addTask(
      payload.title,
      payload.description,
      payload.priority,
      payload.dueDate
    );
  }

  onFilterChange(filter: TaskFilter): void {
    this.taskService.setFilter(filter);
  }
}