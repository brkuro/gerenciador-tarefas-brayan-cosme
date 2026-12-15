import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PriorityLabelPipe } from '../../pipes/priority-label.pipe';
import { tasksSignal } from '../../state/task.store';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [DatePipe, RouterLink, PriorityLabelPipe],
  template: `
    <div class="space-y-6">
      <a routerLink="/" class="ds-btn ds-btn-outline text-xs">&larr; Voltar para a lista</a>

      @if (task(); as currentTask) {
        <article class="ds-card space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div class="flex items-center gap-2">
              <span [class]="currentTask.completed ? 'ds-badge' : 'ds-badge-neutral'">
                {{ currentTask.completed ? '✓ Concluída' : '● Pendente' }}
              </span>
              <span class="ds-badge-neutral">{{ currentTask.priority | priorityLabel }}</span>
            </div>

            <span class="text-xs font-mono text-slate-400">
              ID #{{ currentTask.id }} • {{ currentTask.createdAt | date: 'dd/MM/yyyy HH:mm' }}
            </span>
          </div>

          <div class="space-y-2">
            <h1 class="text-2xl font-bold text-white">{{ currentTask.title }}</h1>
            <p class="text-slate-300 leading-relaxed whitespace-pre-line">{{ currentTask.description }}</p>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
            <button type="button" (click)="toggleStatus(currentTask.id)" class="ds-btn ds-btn-primary">
              {{ currentTask.completed ? 'Reabrir Tarefa' : 'Marcar como Concluída' }}
            </button>
            <button type="button" (click)="deleteAndReturn(currentTask.id)" class="ds-btn ds-btn-danger">
              Excluir Tarefa
            </button>
          </div>
        </article>
      } @else {
        <div class="ds-card text-center py-10 space-y-4">
          <h2 class="text-xl font-semibold text-white">Tarefa não encontrada</h2>
          <p class="text-sm text-slate-400">O registro solicitado não existe ou foi removido da memória.</p>
          <a routerLink="/" class="ds-btn ds-btn-primary">Ir para início</a>
        </div>
      }
    </div>
  `
})
export class TaskDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private taskId = Number(this.route.snapshot.paramMap.get('id'));

  task = computed(() => tasksSignal().find(t => t.id === this.taskId));

  toggleStatus(id: number): void {
    tasksSignal.update(tasks =>
      tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  deleteAndReturn(id: number): void {
    tasksSignal.update(tasks => tasks.filter(t => t.id !== id));
    this.router.navigate(['/']);
  }
}