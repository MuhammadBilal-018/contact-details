import { Routes } from '@angular/router';
import { ContactListComponent } from './features/contacts/components/contact-list/contact-list.component';

export const routes: Routes = [
  {
    path: 'contacts',
    component: ContactListComponent,
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'contacts',
  },
];
