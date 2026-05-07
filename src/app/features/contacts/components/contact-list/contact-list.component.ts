import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { ContactService } from '../../services/contact/contact';
import { ContactDetailsComponent } from '../contact-details/contact-details.component';

@Component({
  selector: 'app-contact-list',
  imports: [MatIconModule, MatDividerModule, ContactDetailsComponent],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.scss',
})
export class ContactListComponent implements OnInit {
  contacts: any[] = [];
  selectedContact: any = null;

  constructor(
    private readonly contactService: ContactService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getContactAPIHandler();
  }

  getContactAPIHandler(): void {
    this.contactService.getContacts().subscribe((contacts) => {
      this.contacts = contacts;
      this.selectedContact = contacts[0] ?? null;
      this.cdr.detectChanges();
    });
  }

  onContactClick(contact: any): void {
    this.selectedContact = contact;
    this.cdr.detectChanges();
  }
}
