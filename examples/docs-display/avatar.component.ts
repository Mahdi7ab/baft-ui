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
    <div lang="fa" dir="rtl" data-example="avatar">
      <p>سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید.</p>
      <div class="avatar-member">
        <baft-avatar name="سارا احمدی" />
        <span>سارا احمدی — پشتیبانی سفارش‌ها</span>
      </div>
      <div class="avatar-member">
        <baft-avatar [name]="memberName" [imageUrl]="imageUrl" [clickable]="true" (avatarClick)="profileShown.set(true)" />
        <span>{{ memberName }} — نمایش مسئولیت</span>
      </div>
      <p role="status" data-example-status="avatar-profile">@if (profileShown()) {
        {{ memberName }} زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.
      }</p>
    </div>
  `,
})
export class AvatarDemoComponent {
  readonly profileShown = signal(false);
  readonly memberName = 'نسترن رضایی';
  readonly imageUrl = profileImage;
}
