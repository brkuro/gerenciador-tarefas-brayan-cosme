import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task } from '../../../models/task.model';
import { PriorityLabelPipe } from '../../../controllers/pipes/priority-label.pipe';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [DatePipe, RouterLink, PriorityLabelPipe],
  template: `
    <div
      class="flex items-start justify-between gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition"
    >
      <div class="flex items-start gap-3">
        <input
          type="checkbox"
          [checked]="task.completed"
          (change)="toggle.emit(task.id)"
          class="mt-1 h-4 w-4 rounded border-slate-600 text-indigo-600 focus:ring-indigo-500"
        />

        <div class="space-y-1">
          <h3
            class="font-medium text-sm"
            [class.line-through]="task.completed"
            [class.text-slate-500]="task.completed"
            [class.text-slate-100]="!task.completed"
          >
            {{ task.title }}
          </h3>

          @if (task.description) {
            <p class="text-xs text-slate-400">{{ task.description }}</p>
          }

          <div class="flex flex-wrap items-center gap-2 pt-1">
            <span
              class="text-xs px-2 py-0.5 rounded-full font-medium"
              [class.bg-rose-500/20]="task.priority === 'alta'"
              [class.text-rose-300]="task.priority === 'alta'"
              [class.bg-amber-500/20]="task.priority === 'media'"
              [class.text-amber-300]="task.priority === 'media'"
              [class.bg-emerald-500/20]="task.priority === 'baixa'"
              [class.text-emerald-300]="task.priority === 'baixa'"
            >
              {{ task.priority | priorityLabel }}
            </span>

            @if (task.dueDate) {
              <span
                class="text-xs px-2 py-0.5 rounded-full border"
                [class.border-rose-500/50]="overdue"
                [class.text-rose-300]="overdue"
                [class.bg-rose-500/10]="overdue"
                [class.border-slate-700]="!overdue"
                [class.text-slate-300]="!overdue"
              >
                Prazo: {{ task.dueDate | date: 'dd/MM/yyyy' }}
                @if (overdue) {
                  • Atrasada
                }
              </span>
            }
          </div>
        </div>
      </div>

      <div class="flex items-center gap-3 shrink-0">
        <a
          [routerLink]="['/tarefa', task.id]"
          class="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
        >
          Detalhes →
        </a>
        <button
          type="button"
          (click)="remove.emit(task.id)"
          class="text-xs text-rose-400 hover:text-rose-300 font-medium"
        >
          Excluir
        </button>
      </div>
    </div>
  `,
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  @Input() overdue = false;

  @Output() toggle = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();
}