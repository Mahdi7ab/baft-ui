export interface BaftRecordField {
  label: string;
  /** Null, undefined and blank strings use the missing-value text; zero is displayed. */
  value?: string | number | null;
}

export interface BaftTimelineEvent {
  /** Optional unique identity for events that are inserted or reordered. */
  id?: string;
  title: string;
  /** A machine-readable HTML datetime value, such as an ISO 8601 timestamp. */
  dateTime: string;
  /** Caller-formatted date or time; defaults to dateTime. */
  timeLabel?: string;
  description?: string;
}

export const recordDetailsLabel = 'جزئیات پرونده';
export const recordDetailsEmptyMessage = 'جزئیاتی برای نمایش وجود ندارد.';
export const recordDetailsMissingValue = 'ثبت نشده';
export const timelineLabel = 'تاریخچهٔ رویدادها';
export const timelineEmptyMessage = 'هنوز رویدادی ثبت نشده است.';

export function displayRecordValue(value: BaftRecordField['value'], missingValue: string): string | number {
  return value == null || (typeof value === 'string' && value.trim() === '') ? missingValue : value;
}
