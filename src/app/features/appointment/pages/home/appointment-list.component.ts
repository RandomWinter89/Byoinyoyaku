import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { HeaderComponent, UserProfile } from '@shared/components/header/header.component';
import { AppointmentService } from '@core/services/appointment.service';
import { Appointment, AppointmentStatus } from '@core/models/appointment.model';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [CommonModule, RouterLink, HeaderComponent],
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.scss'],
})
export class AppointmentListComponent implements OnInit {
  private router = inject(Router);
  private service = inject(AppointmentService);
  private cdr = inject(ChangeDetectorRef);

  currentUser: UserProfile = { name: 'Sarah Mitchell', email: 'sarah.mitchell@example.com' };

  appointments: Appointment[] = [];
  loading = false;
  skeletons = Array(6);

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.loading = true;
    this.service.getAll().subscribe({
      next: (data) => {
        this.appointments = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  statusClass(status: AppointmentStatus): string {
    const map: Record<AppointmentStatus, string> = {
      SCHEDULED: 'badge--yellow',
      CHECKED_IN: 'badge--yellow',
      IN_PROGRESS: 'badge--teal',
      COMPLETED: 'badge--blue',
      CANCELLED: 'badge--gray',
      NO_SHOW: 'badge--gray',
      RESCHEDULED: 'badge--gray'
    };
    return map[status] ?? '';
  }

  newAppointment(): void {
    this.router.navigate(['/appointments/new']);
  }
}
