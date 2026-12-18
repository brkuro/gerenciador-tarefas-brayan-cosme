import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Task, TaskPriority } from '../models/task.model';

export type TaskFilter = 'todas' | 'pendentes' | 'concluidas';

interface ExternalTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const STORAGE_KEY = 'taskflow_tasks_v1';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // 1. Injeta o cliente HTTP do Angular
  private readonly http = inject(HttpClient);

  // 2. Estado principal das tarefas e filtro
  private readonly tasksSignal = signal<Task[]>(this.loadFromStorage());
  readonly filterSignal = signal<TaskFilter>('todas');

  // 3. Novos signals para feedback da requisição HTTP na tela
  readonly isLoading = signal(false);
  readonly apiError = signal<string | null>(null);

  readonly tasks = this.tasksSignal.asReadonly();
  readonly filter = this.filterSignal.asReadonly();

  readonly filteredTasks = computed(() => {
    const currentFilter = this.filterSignal();
    const allTasks = this.tasksSignal();

    if (currentFilter === 'pendentes') {
      return allTasks.filter((t) => !t.completed);
    }
    if (currentFilter === 'concluidas') {
      return allTasks.filter((t) => t.completed);
    }
    return allTasks;
  });

  readonly totalCount = computed(() => this.tasksSignal().length);
  readonly pendingCount = computed(() => this.tasksSignal().filter((t) => !t.completed).length);
  readonly completedCount = computed(() => this.tasksSignal().filter((t) => t.completed).length);

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasksSignal()));
      } catch (error) {
        console.error('Erro ao salvar tarefas no localStorage:', error);
      }
    });
  }

  addTask(title: string, description: string, priority: TaskPriority, dueDate?: string): void {
    const newTask: Task = {
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: title.trim(),
      description: description.trim(),
      priority,
      completed: false,
      createdAt: new Date(),
      dueDate: dueDate ? new Date(`${dueDate}T23:59:59`) : undefined,
    };

    this.tasksSignal.update((current) => [newTask, ...current]);
  }

  toggleTask(id: string): void {
    this.tasksSignal.update((current) =>
      current.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  }

  deleteTask(id: string): void {
    this.tasksSignal.update((current) => current.filter((task) => task.id !== id));
  }

  getTaskById(id: string): Task | undefined {
    return this.tasksSignal().find((task) => task.id === id);
  }

  setFilter(filter: TaskFilter): void {
    this.filterSignal.set(filter);
  }

  isOverdue(task: Task): boolean {
    if (!task.dueDate || task.completed) return false;
    return new Date(task.dueDate).getTime() < Date.now();
  }

  // Novo método que busca tarefas na API externa
  async importFromApi(limit = 5): Promise<void> {
    this.isLoading.set(true); // Ativa o "Importando..." no botão
    this.apiError.set(null);  // Limpa qualquer erro anterior

    try {
      // Faz o GET e espera a resposta
      const todos = await firstValueFrom(
        this.http.get<ExternalTodo[]>(
          `https://jsonplaceholder.typicode.com/todos?_limit=${limit}`
        )
      );

      // Pega os IDs que já existem para não duplicar
      const existingIds = new Set(this.tasksSignal().map((t) => t.id));

      // Converte o formato da API (ExternalTodo) para o nosso formato (Task)
      const importedTasks: Task[] = todos
        .filter((todo) => !existingIds.has(`api-${todo.id}`))
        .map((todo) => ({
          id: `api-${todo.id}`,
          title: todo.title,
          description: 'Tarefa importada via JSONPlaceholder API.',
          priority: 'media' as TaskPriority,
          completed: todo.completed,
          createdAt: new Date(),
        }));

      // Adiciona as novas tarefas no topo da lista
      if (importedTasks.length > 0) {
        this.tasksSignal.update((current) => [...importedTasks, ...current]);
      }
    } catch {
      this.apiError.set('Não foi possível importar tarefas da API no momento.');
    } finally {
      this.isLoading.set(false); // Desativa o "Importando..."
    }
  }

  private loadFromStorage(): Task[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return this.getDefaultTasks();

      const parsed = JSON.parse(raw) as Array<
        Omit<Task, 'createdAt' | 'dueDate'> & { createdAt: string; dueDate?: string }
      >;

      return parsed.map((t) => ({
        ...t,
        createdAt: new Date(t.createdAt),
        dueDate: t.dueDate ? new Date(t.dueDate) : undefined,
      }));
    } catch {
      return this.getDefaultTasks();
    }
  }

  private getDefaultTasks(): Task[] {
    return [
      {
        id: 'seed-1',
        title: 'Refatorar estado para TaskService',
        description: 'Migrar o task.store.ts para Injeção de Dependência com persistência local.',
        priority: 'alta',
        completed: false,
        createdAt: new Date(),
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: 'seed-2',
        title: 'Implementar Reactive Forms',
        description: 'Trocar ngModel por FormGroup com Validators e campo de prazo.',
        priority: 'media',
        completed: false,
        createdAt: new Date(),
      },
    ];
  }
}