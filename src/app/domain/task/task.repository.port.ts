import { Observable } from 'rxjs';
import { Task } from './task.entity';

export abstract class TaskRepositoryPort {
  abstract list(): Observable<readonly Task[]>;
  abstract create(title: string): Observable<Task>;
  abstract toggleCompletion(taskId: string): Observable<void>;
}
