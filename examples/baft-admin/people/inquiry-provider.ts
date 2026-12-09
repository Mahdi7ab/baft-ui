import {InjectionToken} from '@angular/core';
import {createDemoInquiryProvider, type InquiryProvider} from './inquiry';

export const ADMIN_INQUIRY_PROVIDER = new InjectionToken<InquiryProvider>('Admin customer inquiry', {
  providedIn: 'root',
  factory: () => createDemoInquiryProvider(),
});
