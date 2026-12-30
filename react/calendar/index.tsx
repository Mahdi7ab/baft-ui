import React from 'react';
import { Picker, type CalendarPickerProps } from './picker';
export type { CalendarPickerProps } from './picker';
export {BaftDateCalendar, type BaftDateCalendarProps} from './date-calendar';
export function BaftDatePicker(props: CalendarPickerProps) { return <Picker {...props} kind="date" />; }
export function BaftTimePicker(props: CalendarPickerProps) { return <Picker {...props} kind="time" />; }
import type { BaftDateRange, BaftDateTimeRange, BaftTimeRange } from '../../shared/calendar/composition';
export type { BaftDateRange, BaftDateTimeRange, BaftTimeRange } from '../../shared/calendar/composition';
export function BaftDateRangePicker(props: CalendarPickerProps<BaftDateRange>) { return <Picker {...props} kind="range" />; }
export function BaftDateTimePicker(props: CalendarPickerProps) { return <Picker {...props} kind="datetime" />; }
export function BaftTimeRangePicker(props: CalendarPickerProps<BaftTimeRange>) { return <Picker {...props} kind="timerange" />; }
export function BaftDateTimeRangePicker(props: CalendarPickerProps<BaftDateTimeRange>) { return <Picker {...props} kind="datetimerange" />; }
export type {BaftCalendar, BaftCalendarLocale} from '../../shared/calendar';
