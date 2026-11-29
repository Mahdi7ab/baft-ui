import {BaftTimeline, type BaftTimelineEvent} from '../../react';
import '../../styles/tokens.css';
import '../../styles/record-views.css';

const events: readonly BaftTimelineEvent[] = [
  {
    id: 'registered',
    title: 'ثبت سفارش در واحد تدارکات',
    dateTime: '2026-11-25T08:30:00+03:30',
    timeLabel: '۴ آذر ۱۴۰۵، ساعت ۸:۳۰',
    description: 'سفارش سه بسته کاغذ برای شرکت آبان ثبت شد.',
  },
  {
    id: 'approved',
    title: 'تأیید نهایی سفارش پس از تطبیق اقلام بسته‌بندی‌شده با فهرست انبار',
    dateTime: '2026-11-25T10:15:00+03:30',
    timeLabel: '۴ آذر ۱۴۰۵، ساعت ۱۰:۱۵',
    description: 'مسئول انبار تعداد بسته‌ها را با برگهٔ سفارش تطبیق داد و نشانی ورودی بارگیری و نام تحویل‌گیرنده را روی برگهٔ همراه بسته‌ها نوشت.',
  },
  {
    id: 'dispatched',
    title: 'تحویل بسته‌ها به پیک',
    dateTime: '2026-11-25T13:45:00+03:30',
    timeLabel: '۴ آذر ۱۴۰۵، ساعت ۱۳:۴۵',
    description: 'پیک بسته‌ها را از انبار تحویل گرفت. نوبت تحویل به گیرنده ساعت ۱۴ تا ۱۶ است.',
  },
];

export function TimelineDemo() {
  return (
    <div lang="fa" dir="rtl" data-example="timeline">
      <BaftTimeline label="رویدادهای سفارش ۱۰۴۲" events={events} />
    </div>
  );
}
