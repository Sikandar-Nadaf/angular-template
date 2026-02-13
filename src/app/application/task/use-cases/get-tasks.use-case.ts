import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TASK_REPOSITORY } from '@domain/task/task-repository.token';
import { Task } from '@domain/task/task.entity';

@Injectable({ providedIn: 'root' })
export class GetTasksUseCase {
  private readonly repository = inject(TASK_REPOSITORY);

  execute(): Observable<readonly Task[]> {
    return this.repository.list();
  }
}
