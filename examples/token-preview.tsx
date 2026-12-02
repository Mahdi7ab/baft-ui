import type {CSSProperties} from 'react';
import {tokenFamily} from './token-families';
import './token-preview.css';

const labels = {
  color: 'رنگ', space: 'فاصله', radius: 'گردی گوشه', font: 'قلم', text: 'اندازهٔ نوشته',
  line: 'فاصلهٔ سطرها', size: 'ارتفاع', motion: 'مدت حرکت (نمایش ثابت)', shadow: 'سایه',
  'focus-width': 'ضخامت حلقهٔ فوکوس (نمونهٔ ثابت)',
  'focus-offset': 'فاصلهٔ حلقهٔ فوکوس از لبه (نمونهٔ ثابت)',
} as const;

function sampleKind(name: string): keyof typeof labels | undefined {
  const family = tokenFamily(name);
  if (family === 'other') return;
  if (family === 'focus') return name === '--ui-focus-width' ? 'focus-width' : 'focus-offset';
  if (family === 'spacing') return 'space';
  if (family === 'typography') return name === '--ui-font-fa' ? 'font' : name.startsWith('--ui-line-') ? 'line' : 'text';
  return family;
}

export function TokenPreview({name}: {name: string}) {
  const kind = sampleKind(name);
  if (!kind) return null;
  return <figure className="ref-token-preview" data-kind={kind}>
    <figcaption>پیش‌نمایش {labels[kind]} در تم فعلی</figcaption>
    <span className="ref-token-preview-stage" aria-hidden="true">
      <span className="ref-token-preview-sample" style={{'--sample': `var(${name})`} as CSSProperties}>
        {kind === 'font' || kind === 'text' ? 'بافت' : kind === 'line' ? <>سطر اول<br />سطر دوم</> : null}
      </span>
    </span>
  </figure>;
}
