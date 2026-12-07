export interface NotificationFormData {
  subject: string;
  message: string;
  userIds: number[];
  roles: string[];
  agencyIds: string[];
  sendToAll: boolean;
  sendEmail: boolean;
  sendInApp: boolean;
}

export interface AlertFormData {
  subject: string;
  message: string;
  alertType: 'EMERGENCY' | 'SYSTEM' | 'ANNOUNCEMENT' | 'MARKETING' | 'SECURITY';
  status: 'DRAFT' | 'SCHEDULED' | 'SENDING' | 'SENT' | 'FAILED' | 'CANCELLED';
  userIds: number[];
  roles: string[];
  sendToAll: boolean;
  sendEmail: boolean;
  sendInApp: boolean;
  sendPush: boolean;
  scheduledFor?: string;
}

export interface HistoryFiltersState {
  page: number;
  size: number;
  typeFilter: string;
  searchQuery: string;
}
