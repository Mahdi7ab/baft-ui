import {useState} from 'react';
import {BaftScheduleCalendar, type BaftAgendaEvent} from '../../react';
import '../../styles/tokens.css';
import '../../styles/schedule-calendar.css';

const events: readonly BaftAgendaEvent[] = [
  {
    "id": "review",
    "date": "2026-05-18",
    "start": "09:00",
    "end": "10:00",
    "title": "بازبینی طراحی"
  },
  {
    "id": "plan",
    "date": "2026-05-19",
    "start": "11:00",
    "title": "برنامه‌ریزی"
  }
];
export default function ScheduleCalendarExample() {
  const [month, setMonth] = useState('2026-05-18'), [date, setDate] = useState('2026-05-18');
  const [selected, setSelected] = useState('review');
  return <BaftScheduleCalendar label="برنامهٔ تیم" locale="fa" dir="rtl" calendar="jalali"
    month={month} selectedDate={date} events={events} selectableEvents selectedId={selected}
    onMonthChange={next => {setMonth(next); setDate(next);}} onDateSelect={setDate} onEventSelect={setSelected}/>;
}
