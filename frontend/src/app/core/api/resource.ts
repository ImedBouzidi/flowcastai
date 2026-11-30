import { DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { ApiError } from './error.interceptor';

/**
 * Gives every screen explicit loading / error / ready states plus reload().
 * Must be called in an injection context (field initializer or constructor).
 */
export function loadResource<T>(source: () => Observable<T>) {
  const destroyRef = inject(DestroyRef);
  const loading = signal(true);
  const error = signal<ApiError | null>(null);
  const data = signal<T | null>(null);
  const reload = () => {
    loading.set(true);
    error.set(null);
    source().pipe(takeUntilDestroyed(destroyRef)).subscribe({
      next: (d) => { data.set(d); loading.set(false); },
      error: (e: ApiError) => { error.set(e); loading.set(false); },
    });
  };
  reload();
  return {
    loading: loading.asReadonly(),
    error: error.asReadonly(),
    data: data.asReadonly(),
    ready: computed(() => !loading() && !error() && data() !== null),
    reload,
  };
}
