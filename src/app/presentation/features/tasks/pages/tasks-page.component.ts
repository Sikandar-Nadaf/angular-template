import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Task } from '@domain/task/task.entity';
import { GetTasksUseCase } from '@app/application/task/use-cases/get-tasks.use-case';
import { CreateTaskUseCase } from '@app/application/task/use-cases/create-task.use-case';
import { CompleteTaskUseCase } from '@app/application/task/use-cases/complete-task.use-case';
import { ToggleTaskCompletionUseCase } from '@app/application/task/use-cases/toggle-task-completion.use-case';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.scss'
})
export class TasksPageComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly getTasksUseCase = inject(GetTasksUseCase);
  private readonly createTaskUseCase = inject(CreateTaskUseCase);
  private readonly completeTaskUseCase = inject(CompleteTaskUseCase);
  private readonly toggleTaskCompletionUseCase = inject(ToggleTaskCompletionUseCase);

  readonly titleControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(3)]
  });

  readonly isLoading = signal(true);
  readonly tasks = signal<readonly Task[]>([]);
  readonly errorMessage = signal<string | null>(null);

  constructor() {
    this.refresh();
  }

  trackById(_: number, task: Task): string {
    return task.id;
  }

  refresh(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.getTasksUseCase
      .execute()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (tasks) => {
          this.tasks.set(tasks);
          this.isLoading.set(false);
        },
        error: () => {
          this.errorMessage.set('Unable to load tasks.');
          this.isLoading.set(false);
        }
      });
  }

  createTask(): void {
    if (this.titleControl.invalid) {
      this.titleControl.markAsTouched();
      return;
    }

    this.createTaskUseCase
      .execute(this.titleControl.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.titleControl.reset(''),
        error: () => this.errorMessage.set('Unable to create task.')
      });
  }

  completeTask(task: Task): void {
    this.completeTaskUseCase
      .execute(task.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        error: () => this.errorMessage.set('Unable to complete task.')
      });
  }

  toggleCompletion(task: Task): void {
    this.toggleTaskCompletionUseCase
      .execute(task.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        error: () => this.errorMessage.set('Unable to update task.')
      });
  }
}
