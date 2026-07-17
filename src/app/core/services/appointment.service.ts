import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environment/environment';
import { Appointment, CreateAppointmentDTO } from '../models/appointment.model';

interface ApiResponse<T> {
  status: number;
  data: T;
  timestamp: string;
}

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private readonly http = inject(HttpClient);
  private readonly API = `${environment.apiUrl}/api/auth/appointments`;

  getAll(): Observable<Appointment[]> {
    return this.http.get<ApiResponse<Appointment[]>>(`${this.API}/get-list`).pipe(
      map(r => r.data)
    );
  }

  create(dto: CreateAppointmentDTO): Observable<Appointment> {
    return this.http.post<ApiResponse<Appointment>>(`${this.API}/create`, dto).pipe(
      map(r => r.data)
    );
  }
}
