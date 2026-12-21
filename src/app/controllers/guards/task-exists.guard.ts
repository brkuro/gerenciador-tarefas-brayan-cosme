import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TaskService } from '../../models/task.service';

export const taskExistsGuard: CanActivateFn = (route) => {
  const taskService = inject(TaskService);
  const router = inject(Router);

  const id = route.paramMap.get('id');
  if (id && taskService.getTaskById(id)) {
    return true;
  }

  return router.createUrlTree(['/']);
};