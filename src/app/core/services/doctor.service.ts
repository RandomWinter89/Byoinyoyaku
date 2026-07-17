import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {environment} from '../../../environment/environment';
import { map } from 'rxjs/operators';

export interface Doctor {
  id: string;
  // Identity
  firstName: string;
  lastName: string;
  gender: string;
  birthDate: string;

  // Work
  role: string;

  // Contact
  email: string;
  phone: string;
  addressId: string | null;

  // Metadata
  createdAt: string;
}

interface ApiResponse<T> {
  status: number;
  data: T;
  timestamp: string;
}

@Injectable({
  providedIn: 'root',
})
export class DoctorService {
  private readonly http = inject(HttpClient);
  private readonly API = `${environment.apiUrl}/api/auth/staffs`;

  getDoctors(): Observable<Doctor[]> {
    return this.http.get<ApiResponse<Doctor[]>>(`${this.API}/get-list`).pipe(
      map(response => response.data)
    );
  }
}
