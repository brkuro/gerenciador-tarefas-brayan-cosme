import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PriorityLabelPipe } from '../../../controllers/pipes/priority-label.pipe';
import { TaskService } from '../../../models/task.service';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [DatePipe, RouterLink, PriorityLabelPipe],
  template: `
    <div class="space-y-6">
      <a routerLink="/" class="inline-flex items-center text-sm text-indigo-400 hover:text-indigo-300">
        ← Voltar para a lista
      </a>

      @if (task(); as currentTask) {
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5">
          <div class="flex items-start justify-between gap-4">
            <div class="space-y-1">
              <h2 class="text-xl font-bold text-slate-100">{{ currentTask.title }}</h2>
              <p class="text-sm text-slate-400">
                Criada em {{ currentTask.createdAt | date: 'dd/MM/yyyy HH:mm' }}
              </p>
            </div>

            <span
              class="text-xs px-3 py-1 rounded-full font-medium"
              [class.bg-emerald-500/20]="currentTask.completed"
              [class.text-emerald-300]="currentTask.completed"
              [class.bg-amber-500/20]="!currentTask.completed"
              [class.text-amber-300]="!currentTask.completed"
            >
              {{ currentTask.completed ? 'Concluída' : 'Pendente' }}
            </span>
          </div>

          <p class="text-slate-300 text-sm leading-relaxed">
            {{ currentTask.description || 'Sem descrição adicionada.' }}
          </p>

          <div class="flex flex-wrap gap-3 text-xs">
            <span class="px-3 py-1 rounded-lg bg-slate-800 text-slate-200">
              Prioridade: <strong>{{ currentTask.priority | priorityLabel }}</strong>
            </span>

            @if (currentTask.dueDate) {
              <span
                class="px-3 py-1 rounded-lg border"
                [class.border-rose-500/50]="taskService.isOverdue(currentTask)"
                [class.text-rose-300]="taskService.isOverdue(currentTask)"
                [class.border-slate-700]="!taskService.isOverdue(currentTask)"
                [class.text-slate-200]="!taskService.isOverdue(currentTask)"
              >
                Prazo: <strong>{{ currentTask.dueDate | date: 'dd/MM/yyyy' }}</strong>
                @if (taskService.isOverdue(currentTask)) {
                  (Atrasada)
                }
              </span>
            }
          </div>

          <div class="flex items-center gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              (click)="taskService.toggleTask(currentTask.id)"
              class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white transition"
            >
              {{ currentTask.completed ? 'Reabrir tarefa' : 'Marcar como concluída' }}
            </button>
            <button
              type="button"
              (click)="onDelete(currentTask.id)"
              class="px-4 py-2 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-sm font-medium text-rose-300 transition"
            >
              Excluir tarefa
            </button>
          </div>
        </div>
      } @else {
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center space-y-3">
          <p class="text-slate-300 font-medium">Tarefa não encontrada.</p>
          <a routerLink="/" class="inline-block text-sm text-indigo-400 hover:underline">
            Voltar ao início
          </a>
        </div>
      }
    </div>
  `,
})
export class TaskDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly taskService = inject(TaskService);

  private readonly taskId = this.route.snapshot.paramMap.get('id') ?? '';
  protected readonly task = computed(() => this.taskService.getTaskById(this.taskId));

  onDelete(id: string): void {
    this.taskService.deleteTask(id);
    this.router.navigate(['/']);
  }
}