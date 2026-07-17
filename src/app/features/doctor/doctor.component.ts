import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { HeaderComponent, UserProfile } from '@shared/components/header/header.component';
import { DoctorService, Doctor } from '@core/services/doctor.service';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, RouterLink, HeaderComponent],
  templateUrl: './doctor.component.html',
  styleUrls: ['./doctor.component.scss'],
})
export class DoctorsComponent implements OnInit {
  private router = inject(Router);
  private doctorService = inject(DoctorService);
  private cdr = inject(ChangeDetectorRef);

  currentUser: UserProfile = {
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@example.com',
  };

  doctors: Doctor[] = [];
  loading = false;
  skeletons = Array(8);

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.loading = true;
    this.doctorService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  getInitials(doc: Doctor): string {
    return `${doc.firstName[0]}${doc.lastName[0]}`.toUpperCase();
  }

  getHue(doc: Doctor): number {
    return [...doc.firstName].reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;
  }

  viewDoctor(doc: Doctor): void {
    this.router.navigate(['/doctors', doc.id]);
  }

  bookDoctor(doc: Doctor): void {
    this.router.navigate(['/appointments/new'], { queryParams: { doctorId: doc.id } });
  }
}
