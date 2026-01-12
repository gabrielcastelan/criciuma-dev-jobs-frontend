import { Engagement } from '../enums/engagement.enum';
import { OpportunityStatus } from '../enums/opportunity-status.enum';
import { WorkMode } from '../enums/work-mode.enum';

export interface SalaryRange {
  min?: number;
  max?: number;
  currency?: string;
}

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  companyName: string;
  companyId?: string;
  engagement: Engagement;
  workMode: WorkMode;
  location?: string;
  salaryRange?: SalaryRange;
  skills: string[];
  tags?: string[];
  status: OpportunityStatus;
  createdAt: string;
  updatedAt: string;
}
