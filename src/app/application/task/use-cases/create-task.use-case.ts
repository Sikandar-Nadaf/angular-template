import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TASK_REPOSITORY } from '@domain/task/task-repository.token';
import { Task } from '@domain/task/task.entity';

@Injectable({ providedIn: 'root' })
export class CreateTaskUseCase {
  private readonly repository = inject(TASK_REPOSITORY);

  execute(title: string): Observable<Task> {
    const normalizedTitle = title.trim();

    if (!normalizedTitle) {
      throw new Error('Task title is required.');
    }

    return this.repository.create(normalizedTitle);
  }
}
