import React from 'react';
import { Picker, type CalendarPickerProps } from './picker';
export type { CalendarPickerProps } from './picker';
export function BaftDatePicker(props: CalendarPickerProps) { return <Picker {...props} kind="date" />; }
export function BaftTimePicker(props: CalendarPickerProps) { return <Picker {...props} kind="time" />; }
