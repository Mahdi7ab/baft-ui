import {useState} from 'react';
import {BaftAvatar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

const memberName = 'نسترن رضایی';
// A geometric profile image embedded in the snippet; no external asset is needed.
const profileImage = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <path fill="#dbeafe" d="M0 0h48v48H0z"/>
  <path fill="#1e40af" d="M0 0h48L0 48z"/>
  <circle fill="#2563eb" cx="32" cy="32" r="8"/>
</svg>`)}`;
const exampleStyles = `
  [data-example="avatar"] { --ui-control-main: var(--ui-control-touch); }
  [data-example="avatar"] .avatar-member {
    display: grid; grid-template-columns: auto minmax(0, 1fr);
    align-items: center; gap: var(--ui-space-2);
  }
  [data-example="avatar"] .avatar-member + .avatar-member { margin-block-start: var(--ui-space-2); }
`;

export function AvatarDemo() {
  const [profileShown, setProfileShown] = useState(false);

  return (
    <div lang="fa" dir="rtl" data-example="avatar">
      <style>{exampleStyles}</style>
      <p>سارا عکس نمایه ندارد. برای دیدن مسئولیت نسترن در تیم ارسال، تصویر او را انتخاب کنید.</p>
      <div className="avatar-member">
        <BaftAvatar name="سارا احمدی" />
        <span>سارا احمدی — پشتیبانی سفارش‌ها</span>
      </div>
      <div className="avatar-member">
        <BaftAvatar name={memberName} imageUrl={profileImage} onAvatarClick={() => setProfileShown(true)} />
        <span>{memberName} — نمایش مسئولیت</span>
      </div>
      <p role="status" data-example-status="avatar-profile">{profileShown &&
        `${memberName} زمان تحویل سفارش‌های آمادهٔ فروشگاه آبان را با پیک شیفت عصر هماهنگ می‌کند.`}</p>
    </div>
  );
}
