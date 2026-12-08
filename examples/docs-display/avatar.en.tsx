import {useState} from 'react';
import {BaftAvatar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

const memberName = 'Nastaran Rezaei';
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
    <div lang="en" dir="ltr" data-example="avatar">
      <style>{exampleStyles}</style>
      <p>Sara has no profile picture. Select Nastaran’s avatar to see what she does on the shipping team.</p>
      <div className="avatar-member">
        <BaftAvatar name="Sara Ahmadi" />
        <span>Sara Ahmadi — Order support</span>
      </div>
      <div className="avatar-member">
        <BaftAvatar name={memberName} imageUrl={profileImage} onAvatarClick={() => setProfileShown(true)} />
        <span>{memberName} — View team role</span>
      </div>
      <p role="status" data-example-status="avatar-profile">{profileShown &&
        `${memberName} coordinates pickup times for Aban Store orders with the afternoon courier.`}</p>
    </div>
  );
}
