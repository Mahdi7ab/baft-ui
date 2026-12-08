import {Component, signal} from '@angular/core';
import {BaftAvatarComponent} from '../../angular';

// A geometric profile image embedded in the snippet; no external asset is needed.
const profileImage = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>`)}`;

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-avatar-demo',
  standalone: true,
  imports: [BaftAvatarComponent],
  styles: [`
    [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
    .avatar-member {
      display: grid; grid-template-columns: auto minmax(0, 1fr);
      align-items: center; gap: var(--ui-space-2);
    }
    .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
  `],
  template: `
    <div lang="en" dir="ltr" data-example="avatar">
      <p>Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team.</p>
      <div class="avatar-member">
        <baft-avatar name="Sara Ahmadi" />
        <span>Sara Ahmadi — Order support</span>
      </div>
      <div class="avatar-member">
        <baft-avatar [name]="memberName" [imageUrl]="imageUrl" [clickable]="true" (avatarClick)="profileShown.set(true)" />
        <span>{{ memberName }} — View team role</span>
      </div>
      <p role="status" data-example-status="avatar-profile">@if (profileShown()) {
        {{ memberName }} coordinates pickup times for Aban Store orders with the afternoon courier.
      }</p>
    </div>
  `,
})
export class AvatarDemoComponent {
  readonly profileShown = signal(false);
  readonly memberName = 'Nastaran Rezaei';
  readonly imageUrl = profileImage;
}
