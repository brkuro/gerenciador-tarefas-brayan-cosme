import { Component, inject } from '@angular/core';
import { TaskFilterComponent } from '../../components/task-filter/task-filter.component';
import { CreateTaskPayload, TaskFormComponent } from '../../components/task-form/task-form.component';
import { TaskItemComponent } from '../../components/task-item/task-item.component';
import { TaskFilter, TaskService } from '../../services/task.service';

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

      <app-task-filter
        [currentFilter]="taskService.filter()"
        (filterChange)="onFilterChange($event)"
      />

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