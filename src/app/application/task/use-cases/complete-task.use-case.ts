import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TASK_REPOSITORY } from '@domain/task/task-repository.token';

@Injectable({ providedIn: 'root' })
export class CompleteTaskUseCase {
  private readonly repository = inject(TASK_REPOSITORY);

  execute(taskId: string): Observable<void> {
    return this.repository.complete(taskId);
  }
}
