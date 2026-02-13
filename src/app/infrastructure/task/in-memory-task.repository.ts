import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, of, take, tap } from 'rxjs';
import { Task } from '@domain/task/task.entity';
import { TaskRepositoryPort } from '@domain/task/task.repository.port';

const INITIAL_TASKS: readonly Task[] = [
  {
    id: 't-001',
    title: 'Define bounded contexts for your first feature',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 't-002',
    title: 'Add end-to-end test coverage before release',
    completed: true,
    createdAt: new Date().toISOString()
  }
];

@Injectable()
export class InMemoryTaskRepository implements TaskRepositoryPort {
  private readonly tasks$ = new BehaviorSubject<readonly Task[]>(INITIAL_TASKS);

  list(): Observable<readonly Task[]> {
    return this.tasks$.asObservable();
  }

  create(title: string): Observable<Task> {
    const task: Task = {
      id: `t-${Math.random().toString(36).slice(2, 8)}`,
      title,
      completed: false,
      createdAt: new Date().toISOString()
    };

    return of(task).pipe(tap((createdTask) => this.tasks$.next([createdTask, ...this.tasks$.value])));
  }

  complete(taskId: string): Observable<void> {
    return this.tasks$.pipe(
      take(1),
      map((tasks) =>
        tasks.map((task) =>
          task.id === taskId && !task.completed
            ? { ...task, completed: true, completedAt: new Date().toISOString() }
            : task
        )
      ),
      tap((nextTasks) => this.tasks$.next(nextTasks)),
      map(() => void 0)
    );
  }

  toggleCompletion(taskId: string): Observable<void> {
    return this.tasks$.pipe(
      take(1),
      map((tasks) =>
        tasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                completed: !task.completed,
                completedAt: task.completed ? undefined : new Date().toISOString()
              }
            : task
        )
      ),
      tap((nextTasks) => this.tasks$.next(nextTasks)),
      map(() => void 0)
    );
  }
}
