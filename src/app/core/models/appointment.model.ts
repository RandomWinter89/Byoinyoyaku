export type AppointmentStatus = 'SCHEDULED' | 'CHECKED_IN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW' | 'RESCHEDULED';
export type TreatmentType = 'THERAPY' | 'SURGERY' | 'CONSULTANT' | 'AFTERCARE' | 'HEALTH_CHECKUP';

export interface Appointment {
  id: string;
  patient: string;
  patientId: string;
  consultant: string;
  consultantId: string;
  appointmentDate: string;
  status: AppointmentStatus;
  treatment: TreatmentType;
  title: string;
  reason: string;
  createdAt: string;
}

export interface CreateAppointmentDTO {
  patientId: string;
  consultantId: string;
  appointmentDate: string;
  treatment: TreatmentType;
  title: string;
  reason: string;
}
