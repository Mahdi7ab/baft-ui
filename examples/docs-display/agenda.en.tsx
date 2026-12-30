import {useState} from 'react';
import {BaftAgenda, type BaftAgendaEvent} from '../../react';
import '../../styles/tokens.css';
import '../../styles/agenda.css';

const events: readonly BaftAgendaEvent[] = [
  {
    "id": "review",
    "date": "2026-05-18",
    "start": "09:00",
    "end": "10:00",
    "title": "Design review"
  },
  {
    "id": "planning",
    "date": "2026-05-18",
    "start": "11:00",
    "title": "Planning"
  }
];
export default function AgendaExample() {
  const [selected, setSelected] = useState('review');
  return <BaftAgenda label="Team agenda" locale="en" dir="ltr" events={events} selectable selectedId={selected} onEventSelect={setSelected}/>;
}
