import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderComponent, UserProfile } from '@shared/components/header/header.component';
import { AppointmentService } from '@core/services/appointment.service';
import { DoctorService, Doctor } from '@core/services/doctor.service';
import { TreatmentType } from '@core/models/appointment.model';

@Component({
  selector: 'app-create-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './create-appointment.component.html',
  styleUrls: ['./create-appointment.component.scss'],
})
export class CreateAppointmentComponent implements OnInit {
  private router = inject(Router);
  private appointmentService = inject(AppointmentService);
  private doctorService = inject(DoctorService);
  private cdr = inject(ChangeDetectorRef);

  currentUser: UserProfile = { name: 'Sarah Mitchell', email: 'sarah.mitchell@example.com' };

  doctors: Doctor[] = [];
  loadingDoctors = false;
  submitting = false;
  error: string | null = null;

  treatments: TreatmentType[] = ['THERAPY', 'SURGERY', 'CONSULTANT', 'AFTERCARE', 'HEALTH_CHECKUP'];

  form = {
    consultantId: '',
    appointmentDate: '',
    treatment: '' as TreatmentType | '',
    title: '',
    reason: '',
  };

  ngOnInit(): void {
    this.loadDoctors();
  }

  private loadDoctors(): void {
    this.loadingDoctors = true;
    this.doctorService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
        this.loadingDoctors = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loadingDoctors = false;
        this.cdr.detectChanges();
      },
    });
  }

  doctorName(id: string): string {
    const doc = this.doctors.find(d => d.id === id);
    return doc ? `Dr. ${doc.firstName} ${doc.lastName}` : '';
  }

  submit(): void {
    const userId = localStorage.getItem('userId');
    if (!userId) return;

    if (!this.form.consultantId || !this.form.appointmentDate || !this.form.treatment || !this.form.title) {
      this.error = 'Please fill in all required fields.';
      return;
    }

    this.submitting = true;
    this.error = null;

    this.appointmentService.create({
      patientId: userId,
      consultantId: this.form.consultantId,
      appointmentDate: this.form.appointmentDate,
      treatment: this.form.treatment as TreatmentType,
      title: this.form.title,
      reason: this.form.reason,
    }).subscribe({
      next: () => {
        this.router.navigate(['/appointments']);
      },
      error: () => {
        this.error = 'Failed to create appointment. Please try again.';
        this.submitting = false;
        this.cdr.detectChanges();
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/appointments']);
  }
}
