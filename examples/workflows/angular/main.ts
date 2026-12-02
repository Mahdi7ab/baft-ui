// The minimal Vite runner uses the compiler facade for Angular's prebuilt packages.
// This example and Baft's source are AOT compiled with ngc.
import '@angular/compiler';
import {bootstrapApplication} from '@angular/platform-browser';
import {OrderWorkflowComponent} from './order-workflow.component';

void bootstrapApplication(OrderWorkflowComponent);
