import { Pipe, PipeTransform } from '@angular/core';
import { TaskPriority } from '../../models/task.model';

@Pipe({
  name: 'priorityLabel',
  standalone: true
})
export class PriorityLabelPipe implements PipeTransform {
  transform(value: TaskPriority): string {
    const labels: Record<TaskPriority, string> = {
      baixa: '🟢 Baixa',
      media: '🟡 Média',
      alta: '🔴 Alta'
    };
    return labels[value] ?? value;
  }
}