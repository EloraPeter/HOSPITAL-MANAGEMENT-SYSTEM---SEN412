export type AppointmentStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';

export interface CreateAppointmentRequest {
  patient_id: number;
  doctor_id: number;
  appointment_date: string;
  time_slot: string;
  status?: AppointmentStatus;
  notes?: string;
}

export interface UpdateAppointmentRequest {
  appointment_date?: string;
  time_slot?: string;
  status?: AppointmentStatus;
  notes?: string;
}

// Matches backend response from GET /appointments
export interface Appointment {
  id: number;
  patient: {
    id: number;
    name: string;
  };
  doctor: {
    id: number;
    name: string;
    specialty: string;
  };
  appointment_date: string;
  time_slot: string;
  status: AppointmentStatus;
  notes: string;
  created_at: string;
}

export interface AppointmentWithDetails {
  id: string;
  patient_id: string;
  doctor_id: string;
  appointment_date: string;
  time_slot: string;
  duration_minutes: number;
  type: string;
  status: AppointmentStatus;
  reason: string;
  notes?: string;
  created_at: string;
  updated_at: string;
  patient: {
    user: { first_name: string; last_name: string; email: string; phone: string };
    blood_group: string;
  };
  doctor: {
    user: { first_name: string; last_name: string };
    specialty: string;
    department: string;
  };
}
