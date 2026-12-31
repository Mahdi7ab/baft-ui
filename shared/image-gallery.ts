export interface BaftGalleryImage {
  /** Stable and unique within the gallery. */
  id: string; src: string; alt: string; caption?: string;
}

export function galleryLabels(locale = 'fa') {
  return locale.toLowerCase().startsWith('en') ? {
    navigation: 'Image navigation', previous: 'Previous image', next: 'Next image', open: 'Open full-size image',
    close: 'Close image preview', preview: 'Image preview', failed: 'Image could not be loaded', empty: 'No images available',
    position: (index: number, total: number) => `Image ${index} of ${total}`,
  } : {
    navigation: 'پیمایش تصاویر', previous: 'تصویر قبلی', next: 'تصویر بعدی', open: 'باز کردن تصویر بزرگ',
    close: 'بستن پیش‌نمایش تصویر', preview: 'پیش‌نمایش تصویر', failed: 'تصویر بارگذاری نشد', empty: 'تصویری برای نمایش وجود ندارد',
    position: (index: number, total: number) => `تصویر ${index.toLocaleString('fa-IR')} از ${total.toLocaleString('fa-IR')}`,
  };
}

/** Native dialogs supply modal focus containment. Restore the initiating control on close. */
export function openGalleryDialog(dialog: HTMLDialogElement, opener: HTMLElement | null, fallback: () => HTMLElement | null | undefined) {
  if (!dialog.open) dialog.showModal();
  return () => {
    if (dialog.open) dialog.close();
    const target = opener?.isConnected ? opener : fallback();
    if (target?.isConnected) target.focus({preventScroll: true});
  };
}
