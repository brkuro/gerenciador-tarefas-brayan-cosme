import { Routes } from '@angular/router';
import { taskExistsGuard } from './controllers/guards/task-exists.guard';
import { TaskDetailComponent } from './views/pages/task-detail/task-detail.component';
import { TaskListComponent } from './views/pages/task-list/task-list.component';

export const routes: Routes = [
  {
    path: '',
    component: TaskListComponent,
    title: 'TaskFlow — Minhas Tarefas',
  },
  {
    path: 'tarefa/:id',
    component: TaskDetailComponent,
    canActivate: [taskExistsGuard],
    title: 'TaskFlow — Detalhes da Tarefa',
  },
  {
    path: '**',
    redirectTo: '',
  },
];