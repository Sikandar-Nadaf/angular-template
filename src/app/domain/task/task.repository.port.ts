import { Observable } from 'rxjs';
import { Task } from './task.entity';

export abstract class TaskRepositoryPort {
  abstract list(): Observable<readonly Task[]>;
  abstract create(title: string): Observable<Task>;
  abstract complete(taskId: string): Observable<void>;
  abstract toggleCompletion(taskId: string): Observable<void>;
}
