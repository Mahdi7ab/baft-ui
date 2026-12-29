import {afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {SetupPrerequisiteDialogComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/pattern-dialog.css globally in the host application.
@Component({
  selector: 'app-docs-setup-prerequisite-dialog-demo',
  standalone: true,
  imports: [SetupPrerequisiteDialogComponent, UiButtonComponent],
  template: `
    <div lang="en" dir="ltr" data-example="setup-prerequisite-dialog">
      <button #opener app-button size="lg" type="button" aria-haspopup="dialog"
        data-dialog-trigger="setup-prerequisite-dialog" (click)="open.set(true)">
        Prepare order for shipping
      </button>
      <p role="status" style="color: var(--ui-text-muted)">
        {{ nextStep() ? 'Next step in this example: ' + nextStep() + '.' : 'No shipping warehouse has been selected yet.' }}
      </p>
      @if (open()) {
        <app-setup-prerequisite-dialog locale="en"
          title="Choose a shipping warehouse first"
          detail="To prepare order 1042, choose the warehouse that will ship the packages."
          requiredStep="Choose shipping warehouse"
          (dismissed)="close()" (setup)="startSetup($event)" />
      }
    </div>
  `,
})
export class SetupPrerequisiteDialogDemo {
  private readonly injector = inject(Injector);
  private readonly opener = viewChild.required<UiButtonComponent, ElementRef<HTMLButtonElement>>('opener', {read: ElementRef});
  readonly open = signal(false);
  readonly nextStep = signal('');

  close() {
    this.open.set(false);
    // Restore focus after the modal has been removed, not while the opener is inert.
    afterNextRender(() => this.opener().nativeElement.focus(), {injector: this.injector});
  }

  startSetup(step: string) {
    this.nextStep.set(step);
    this.close();
  }
}
