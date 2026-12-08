import React from 'react';
import { Picker, type CalendarPickerProps } from './picker';
export type { CalendarPickerProps } from './picker';
export function BaftDatePicker(props: CalendarPickerProps) { return <Picker {...props} kind="date" />; }
export function BaftTimePicker(props: CalendarPickerProps) { return <Picker {...props} kind="time" />; }
import type { BaftDateRange } from '../../shared/calendar/composition';
export type { BaftDateRange } from '../../shared/calendar/composition';
export function BaftDateRangePicker(props: CalendarPickerProps<BaftDateRange>) { return <Picker {...props} kind="range" />; }
export function BaftDateTimePicker(props: CalendarPickerProps) { return <Picker {...props} kind="datetime" />; }
export type {BaftCalendar, BaftCalendarLocale} from '../../shared/calendar';
