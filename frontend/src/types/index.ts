export type UserRole = 'ROLE_PATIENT' | 'ROLE_DOCTOR_ADMIN';

export interface User {
  id: number;
  name: string;
  mobileNumber: string;
  role: UserRole;
  age?: number;
  place?: string;
  gender?: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  id: number;
  name: string;
  mobileNumber: string;
  role: UserRole;
  age?: number;
  place?: string;
  gender?: string;
}

export interface QueryResponse {
  id: number;
  doctorId: number;
  doctorName: string;
  responseMessage: string;
  createdAt: string;
}

export type QueryStatus = 'PENDING' | 'ANSWERED';

export interface PatientQuery {
  id: number;
  patientId: number;
  patientName: string;
  patientMobile: string;
  patientAge?: number;
  patientPlace?: string;
  patientGender?: string;
  subject: string;
  description: string;
  symptomsDuration?: string;
  currentMedications?: string;
  status: QueryStatus;
  createdAt: string;
  updatedAt?: string;
  responses: QueryResponse[];
}

export interface CenterInfo {
  name: string;
  tag: string;
  address: string;
  phoneNumbers: string[];
  email?: string;
  websiteUrl?: string;
  appointmentUrl?: string;
  googleMapsQuery?: string;
  timingNote?: string;
}

export interface DoctorInfo {
  name: string;
  title: string;
  specialty: string;
  degrees: string[];
  educationSummary: string;
  bio: string;
  areasOfExpertise: string[];
  centers: CenterInfo[];
  facebookUrl: string;
}

export interface DoctorStats {
  totalPatients: number;
  pendingQueries: number;
  answeredQueries: number;
  totalQueries: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
  isEmergency?: boolean;
  emergencyMessage?: string;
  disclaimer?: string;
  suggestedFollowUps?: string[];
}

export interface AiConcernRequest {
  prompt: string;
  history?: Array<{
    role: string;
    content: string;
  }>;
  patientAge?: number;
  patientGender?: string;
  knownCondition?: string;
}

export interface AiConcernResponse {
  reply: string;
  disclaimer: string;
  emergency: boolean;
  emergencyMessage?: string;
  suggestedFollowUps: string[];
}

