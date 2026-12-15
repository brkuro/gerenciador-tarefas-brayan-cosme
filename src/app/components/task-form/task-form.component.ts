import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskPriority } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <form (ngSubmit)="onSubmit()" class="ds-card space-y-4">
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 class="text-lg font-semibold text-white">Nova Tarefa</h2>
        <span class="ds-badge">Signals + Two-Way Binding</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="sm:col-span-2">
          <label for="task-title" class="block text-xs font-mono text-slate-400 uppercase mb-1.5">
            Título da Tarefa *
          </label>
          <input
            id="task-title"
            name="title"
            type="text"
            [(ngModel)]="title"
            required
            placeholder="Ex: Estudar Signals e Rotas no Angular..."
            class="ds-input"
          />
        </div>

        <div>
          <label for="task-priority" class="block text-xs font-mono text-slate-400 uppercase mb-1.5">
            Prioridade
          </label>
          <select id="task-priority" name="priority" [(ngModel)]="priority" class="ds-input">
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>
        </div>
      </div>

      <div>
        <label for="task-desc" class="block text-xs font-mono text-slate-400 uppercase mb-1.5">
          Descrição / Detalhes
        </label>
        <textarea
          id="task-desc"
          name="description"
          rows="2"
          [(ngModel)]="description"
          placeholder="Adicione observações, links ou critérios de conclusão..."
          class="ds-input"
        ></textarea>
      </div>

      <div class="flex justify-end">
        <button type="submit" [disabled]="!title.trim()" class="ds-btn ds-btn-primary">
          + Adicionar Tarefa
        </button>
      </div>
    </form>
  `
})
export class TaskFormComponent {
  @Output() taskCreated = new EventEmitter<Omit<Task, 'id' | 'completed' | 'createdAt'>>();

  title = '';
  description = '';
  priority: TaskPriority = 'media';

  onSubmit(): void {
    if (!this.title.trim()) return;

    this.taskCreated.emit({
      title: this.title.trim(),
      description: this.description.trim() || 'Sem descrição adicional.',
      priority: this.priority
    });

    this.title = '';
    this.description = '';
    this.priority = 'media';
  }
}