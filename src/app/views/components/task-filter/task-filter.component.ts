import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskFilterStatus } from '../../../models/task.model';
@Component({
  selector: 'app-task-filter',
  standalone: true,
  template: `
    <div class="flex flex-wrap items-center justify-between gap-4 bg-card-dark/60 border border-slate-800 rounded-xl p-4">
      <div class="flex items-center gap-2">
        @for (option of filterOptions; track option.value) {
          <button
            type="button"
            (click)="filterChange.emit(option.value)"
            [class]="currentFilter === option.value ? 'ds-btn ds-btn-primary text-xs py-1.5' : 'ds-btn ds-btn-outline text-xs py-1.5'"
          >
            {{ option.label }}
          </button>
        }
      </div>

      <div class="text-xs font-mono text-slate-400">
        Concluídas: <span class="text-brand-400 font-semibold">{{ completedCount }}</span> / {{ totalCount }}
      </div>
    </div>
  `
})
export class TaskFilterComponent {
  @Input({ required: true }) currentFilter: TaskFilterStatus = 'todas';
  @Input() totalCount = 0;
  @Input() completedCount = 0;
  @Output() filterChange = new EventEmitter<TaskFilterStatus>();

  filterOptions: { label: string; value: TaskFilterStatus }[] = [
    { label: 'Todas', value: 'todas' },
    { label: 'Pendentes', value: 'pendentes' },
    { label: 'Concluídas', value: 'concluidas' }
  ];
}