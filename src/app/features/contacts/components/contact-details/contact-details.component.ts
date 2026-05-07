import { ChangeDetectorRef, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContactService } from '../../services/contact/contact';

@Component({
  selector: 'app-contact-details',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './contact-details.component.html',
  styleUrl: './contact-details.component.scss',
})
export class ContactDetailsComponent implements OnChanges {
  @Input() contact: any;
  email: any = null;

  constructor(
    private readonly contactService: ContactService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['contact'] && this.contact?.id) {
      this.email = null;
      this.getEmailAPIHandler();
    }
  }

  getEmailAPIHandler(): void {
    this.contactService.getEmail(this.contact.id).subscribe((emails) => {
      this.email = emails?.[0] ?? null;
      this.cdr.detectChanges();
    });
  }
}
