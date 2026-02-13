import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { firstValueFrom, of } from 'rxjs';
import { CreateTaskUseCase } from './create-task.use-case';
import { TASK_REPOSITORY } from '@domain/task/task-repository.token';

describe('CreateTaskUseCase', () => {
  it('normalizes title before creating task', async () => {
    const createSpy = vi.fn().mockReturnValue(
      of({ id: '1', title: 'My Task', completed: false, createdAt: new Date().toISOString() })
    );

    TestBed.configureTestingModule({
      providers: [
        CreateTaskUseCase,
        {
          provide: TASK_REPOSITORY,
          useValue: {
            create: createSpy,
            list: () => of([]),
            complete: () => of(void 0),
            toggleCompletion: () => of(void 0)
          }
        }
      ]
    });

    const useCase = TestBed.inject(CreateTaskUseCase);

    await firstValueFrom(useCase.execute('  My Task  '));
    expect(createSpy).toHaveBeenCalledWith('My Task');
  });
});
