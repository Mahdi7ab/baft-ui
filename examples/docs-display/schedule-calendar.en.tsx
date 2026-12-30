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
    "title": "Design review"
  },
  {
    "id": "plan",
    "date": "2026-05-19",
    "start": "11:00",
    "title": "Planning"
  }
];
export default function ScheduleCalendarExample() {
  const [month, setMonth] = useState('2026-05-18'), [date, setDate] = useState('2026-05-18');
  const [selected, setSelected] = useState('review');
  return <BaftScheduleCalendar label="Team schedule" locale="en" dir="ltr" calendar="gregorian"
    month={month} selectedDate={date} events={events} selectableEvents selectedId={selected}
    onMonthChange={next => {setMonth(next); setDate(next);}} onDateSelect={setDate} onEventSelect={setSelected}/>;
}
