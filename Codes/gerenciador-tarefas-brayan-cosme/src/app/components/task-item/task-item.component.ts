import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Task } from '../../models/task.model';
import { PriorityLabelPipe } from '../../pipes/priority-label.pipe';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [DatePipe, RouterLink, PriorityLabelPipe],
  template: `
    <article
      class="ds-card flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      [class.opacity-60]="task.completed"
    >
      <div class="flex items-start gap-3.5">
        <input
          type="checkbox"
          [checked]="task.completed"
          (change)="toggleComplete.emit(task.id)"
          [attr.aria-label]="'Concluir tarefa ' + task.title"
          class="mt-1 h-4 w-4 rounded border-slate-700 bg-slate-900 accent-brand-500 cursor-pointer"
        />

        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <h3
              class="font-semibold text-base text-white transition-all"
              [class.line-through]="task.completed"
              [class.text-slate-400]="task.completed"
            >
              {{ task.title }}
            </h3>
            <span class="ds-badge-neutral">{{ task.priority | priorityLabel }}</span>
          </div>

          <p class="text-xs font-mono text-slate-400">
            Criada em {{ task.createdAt | date: 'dd/MM/yyyy HH:mm' }}
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2 self-end sm:self-center shrink-0">
        <a [routerLink]="['/tarefa', task.id]" class="ds-btn ds-btn-outline text-xs py-1.5 px-3">
          Detalhes →
        </a>
        <button
          type="button"
          (click)="deleteTask.emit(task.id)"
          class="ds-btn ds-btn-danger text-xs py-1.5 px-3"
        >
          Remover
        </button>
      </div>
    </article>
  `
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  @Output() toggleComplete = new EventEmitter<number>();
  @Output() deleteTask = new EventEmitter<number>();
}