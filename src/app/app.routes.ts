import { Routes } from '@angular/router';
import { TaskListComponent } from './pages/task-list/task-list.component';
import { TaskDetailComponent } from './pages/task-detail/task-detail.component';

export const routes: Routes = [
  { path: '', component: TaskListComponent, title: 'TaskFlow — Gerenciador de Tarefas' },
  { path: 'tarefa/:id', component: TaskDetailComponent, title: 'Detalhes da Tarefa — TaskFlow' },
  { path: '**', redirectTo: '' }
];