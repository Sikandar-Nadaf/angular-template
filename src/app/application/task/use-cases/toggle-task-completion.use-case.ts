import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TASK_REPOSITORY } from '@domain/task/task-repository.token';

@Injectable({ providedIn: 'root' })
export class ToggleTaskCompletionUseCase {
  private readonly repository = inject(TASK_REPOSITORY);

  execute(taskId: string): Observable<void> {
    return this.repository.toggleCompletion(taskId);
  }
}
