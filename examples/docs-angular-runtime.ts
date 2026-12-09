import {createComponent, type Type, type ComponentRef} from '@angular/core';
import {createApplication} from '@angular/platform-browser';
import '../styles/angular-controls.css';
import '../styles/components.css';

export async function mountAngularExample<T>(component: Type<T>, hostElement: HTMLElement, cancelled: () => boolean, initialize?: (ref: ComponentRef<T>) => void) {
  const app = await createApplication();
  if (cancelled()) { app.destroy(); return; }
  try {
    const ref = createComponent(component, {hostElement, environmentInjector: app.injector});
    initialize?.(ref);
    app.attachView(ref.hostView);
    ref.changeDetectorRef.detectChanges();
    return () => app.destroy();
  } catch (error) {
    app.destroy();
    throw error;
  }
}
