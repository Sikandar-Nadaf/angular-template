import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '@domain/task/task.entity';
import { TaskRepositoryPort } from '@domain/task/task.repository.port';

@Injectable()
export class HttpTaskRepository implements TaskRepositoryPort {
  private readonly httpClient = inject(HttpClient);

  list(): Observable<readonly Task[]> {
    return this.httpClient.get<readonly Task[]>('/tasks');
  }

  create(title: string): Observable<Task> {
    return this.httpClient.post<Task>('/tasks', { title });
  }

  complete(taskId: string): Observable<void> {
    return this.httpClient.patch<void>(`/tasks/${taskId}/complete`, {});
  }

  toggleCompletion(taskId: string): Observable<void> {
    return this.httpClient.patch<void>(`/tasks/${taskId}/toggle-completion`, {});
  }
}
