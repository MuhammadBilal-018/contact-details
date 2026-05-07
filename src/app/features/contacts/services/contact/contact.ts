import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ENDPOINTS } from '../../../../core/api/api-endpoints';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  constructor(private readonly http: HttpClient) {}

  getContacts(): Observable<any> {
    return this.http.get<any>(ENDPOINTS.CONTACTS);
  }

  getEmail(id: string): Observable<any> {
    return this.http.get<any>(`${ENDPOINTS.CONTACTS}/${id}/email_addresses`);
  }
}
