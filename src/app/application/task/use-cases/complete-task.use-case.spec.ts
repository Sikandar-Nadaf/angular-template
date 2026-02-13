import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { firstValueFrom, of } from 'rxjs';
import { CompleteTaskUseCase } from './complete-task.use-case';
import { TASK_REPOSITORY } from '@domain/task/task-repository.token';

describe('CompleteTaskUseCase', () => {
  it('delegates completion to the repository', async () => {
    const completeSpy = vi.fn().mockReturnValue(of(void 0));

    TestBed.configureTestingModule({
      providers: [
        CompleteTaskUseCase,
        {
          provide: TASK_REPOSITORY,
          useValue: {
            create: () => of({ id: '1', title: 'Task', completed: false, createdAt: new Date().toISOString() }),
            list: () => of([]),
            complete: completeSpy,
            toggleCompletion: () => of(void 0)
          }
        }
      ]
    });

    const useCase = TestBed.inject(CompleteTaskUseCase);

    await firstValueFrom(useCase.execute('t-123'));
    expect(completeSpy).toHaveBeenCalledWith('t-123');
  });
});
