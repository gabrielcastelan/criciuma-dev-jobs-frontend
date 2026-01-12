import { ApplicationStatus } from '../enums/application-status.enum';

export interface Application {
  id: string;
  userId: string;
  opportunityId: string;
  message?: string;
  attachmentUrl?: string;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicantSummary {
  applicationId: string;
  userId: string;
  name: string;
  email: string;
  skills?: string[];
  status: ApplicationStatus;
  submittedAt: string;
}
