import {Component} from '@angular/core';
import {BaftCardComponent} from '../../angular';

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-card-demo',
  standalone: true,
  imports: [BaftCardComponent],
  template: `
    <div lang="en" dir="ltr" data-example="card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <baft-card cardTitle="Delivery instructions for order 1042 at Aban headquarters">
        <p style="margin: 0">
          Use the Beheshti Street loading entrance and deliver three packages of paper to the ground-floor procurement desk.
          If the entrance is closed, call the recipient for an alternate route before leaving.
        </p>
      </baft-card>
    </div>
  `,
})
export class CardDemo {}
