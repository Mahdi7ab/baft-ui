import '@angular/compiler';
import {bootstrapApplication} from '@angular/platform-browser';
import '../../../styles/tokens.css';
import '../../../styles/angular-controls.css';
import '../../../styles/components.css';
import '../../../styles/data-grid.css';
import {AdminHostComponent} from '../../../dist/docs-angular/examples/baft-admin/host/host.component.js';
bootstrapApplication(AdminHostComponent).catch(() => {
  document.querySelector('baft-admin-host').textContent = 'BaftAdmin بارگیری نشد. صفحه را دوباره بارگیری کنید.';
});
