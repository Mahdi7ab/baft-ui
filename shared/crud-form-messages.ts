/** UI copy for CrudSimpleForm and CrudWizard. Field labels, hints and option labels are supplied by the host. */
export interface CrudFormMessages {
  choose: string;
  cancel: string;
  back: string;
  next: string;
  save: string;
  required: string;
  /** Heading for the Angular form’s linked validation summary. */
  errorSummaryHeading?: string;
  invalidOption: string;
  invalidNumber: string;
  minimum: (limit: number) => string;
  maximum: (limit: number) => string;
  /**
   * Current is the one-based display position, not the configured step ID.
   * The English default omits the colon when there is no title in all adapters.
   */
  stepProgress: (current: number, total: number, title?: string) => string;
}

const english: Readonly<Required<CrudFormMessages>> = {
  choose: 'Choose…', cancel: 'Cancel', back: 'Back', next: 'Next', save: 'Save',
  errorSummaryHeading: 'Fix the following errors',
  required: 'Required', invalidOption: 'Choose an available option', invalidNumber: 'Enter a number',
  minimum: limit => `Minimum: ${limit}`,
  maximum: limit => `Maximum: ${limit}`,
  stepProgress: (current, total, title) => `Step ${current} of ${total}${title ? `: ${title}` : ''}`,
};

const faNumber = new Intl.NumberFormat('fa-IR', {maximumSignificantDigits: 21});
export const crudFormMessagesFa: Readonly<CrudFormMessages> = Object.freeze<CrudFormMessages>({
  choose: 'انتخاب کنید…', cancel: 'انصراف', back: 'قبلی', next: 'بعدی', save: 'ذخیره',
  errorSummaryHeading: 'خطاهای زیر را برطرف کنید',
  required: 'تکمیل این فیلد الزامی است', invalidOption: 'یکی از گزینه‌های موجود را انتخاب کنید', invalidNumber: 'یک عدد وارد کنید',
  minimum: limit => `حداقل: ${faNumber.format(limit)}`,
  maximum: limit => `حداکثر: ${faNumber.format(limit)}`,
  stepProgress: (current, total, title) => `مرحلهٔ ${faNumber.format(current)} از ${faNumber.format(total)}${title ? `: ${title}` : ''}`,
});

export function resolveCrudFormMessages(messages?: Partial<CrudFormMessages>): Required<CrudFormMessages> {
  return {
    choose: messages?.choose ?? english.choose,
    cancel: messages?.cancel ?? english.cancel,
    back: messages?.back ?? english.back,
    next: messages?.next ?? english.next,
    save: messages?.save ?? english.save,
    errorSummaryHeading: messages?.errorSummaryHeading ?? english.errorSummaryHeading,
    required: messages?.required ?? english.required,
    invalidOption: messages?.invalidOption ?? english.invalidOption,
    invalidNumber: messages?.invalidNumber ?? english.invalidNumber,
    minimum: messages?.minimum ?? english.minimum,
    maximum: messages?.maximum ?? english.maximum,
    stepProgress: messages?.stepProgress ?? english.stepProgress,
  };
}

export type CrudFieldIssue =
  | {kind: 'required' | 'invalidOption' | 'invalidNumber'}
  | {kind: 'minimum' | 'maximum'; limit: number};

export function crudFieldIssueMessage(issue: CrudFieldIssue | undefined, messages: CrudFormMessages): string | undefined {
  return issue && ('limit' in issue ? messages[issue.kind](issue.limit) : messages[issue.kind]);
}
