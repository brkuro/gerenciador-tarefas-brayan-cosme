import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskPriority } from '../../../models/task.model';
export interface CreateTaskPayload {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate?: string;
}

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form
      [formGroup]="form"
      (ngSubmit)="onSubmit()"
      class="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="md:col-span-2 space-y-1">
          <label for="title" class="block text-sm font-medium text-slate-300">
            Título da tarefa *
          </label>
          <input
            id="title"
            type="text"
            formControlName="title"
            placeholder="Ex: Estudar RxJS e HttpClient"
            class="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          @if (form.controls.title.touched && form.controls.title.invalid) {
            <p class="text-xs text-rose-400">Informe um título com pelo menos 3 caracteres.</p>
          }
        </div>

        <div class="space-y-1">
          <label for="priority" class="block text-sm font-medium text-slate-300">
            Prioridade
          </label>
          <select
            id="priority"
            formControlName="priority"
            class="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
          >
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="md:col-span-2 space-y-1">
          <label for="description" class="block text-sm font-medium text-slate-300">
            Descrição
          </label>
          <input
            id="description"
            type="text"
            formControlName="description"
            placeholder="Detalhes opcionais sobre a tarefa..."
            class="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div class="space-y-1">
          <label for="dueDate" class="block text-sm font-medium text-slate-300">
            Prazo (opcional)
          </label>
          <input
            id="dueDate"
            type="date"
            formControlName="dueDate"
            class="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div class="flex justify-end">
        <button
          type="submit"
          [disabled]="form.invalid"
          class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium text-white transition"
        >
          Adicionar tarefa
        </button>
      </div>
    </form>
  `,
})
export class TaskFormComponent {
  private readonly fb = inject(FormBuilder);

  @Output() taskCreated = new EventEmitter<CreateTaskPayload>();

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
    priority: ['media' as TaskPriority, [Validators.required]],
    dueDate: [''],
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { title, description, priority, dueDate } = this.form.getRawValue();
    this.taskCreated.emit({
      title,
      description,
      priority,
      dueDate: dueDate || undefined,
    });

    this.form.reset({
      title: '',
      description: '',
      priority: 'media',
      dueDate: '',
    });
  }
}