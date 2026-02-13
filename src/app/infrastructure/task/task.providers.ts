import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { APP_ENV } from '@app/core/tokens/app-env.token';
import { environment } from '@env/environment';
import { TASK_REPOSITORY } from '@domain/task/task-repository.token';
import { HttpTaskRepository } from './http-task.repository';
import { InMemoryTaskRepository } from './in-memory-task.repository';

export function provideTaskDataAccess(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: APP_ENV,
      useValue: environment
    },
    {
      provide: TASK_REPOSITORY,
      useClass: environment.useMockApi ? InMemoryTaskRepository : HttpTaskRepository
    }
  ]);
}
