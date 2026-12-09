import {createComponent, type Type} from '@angular/core';
import {createApplication} from '@angular/platform-browser';
import '../styles/angular-controls.css';
import '../styles/components.css';

export async function mountAngularExample(component: Type<unknown>, hostElement: HTMLElement, cancelled: () => boolean) {
  const app = await createApplication();
  if (cancelled()) { app.destroy(); return; }
  try {
    const ref = createComponent(component, {hostElement, environmentInjector: app.injector});
    app.attachView(ref.hostView);
    ref.changeDetectorRef.detectChanges();
    return () => app.destroy();
  } catch (error) {
    app.destroy();
    throw error;
  }
}
