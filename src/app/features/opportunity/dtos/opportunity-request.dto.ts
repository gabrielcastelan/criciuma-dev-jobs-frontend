import { Engagement } from '../enums/engagement.enum';
import { OpportunityStatus } from '../enums/opportunity-status.enum';
import { WorkMode } from '../enums/work-mode.enum';

export interface OpportunityRequestDto {
  title: string;
  description: string;
  companyName?: string;
  engagement: Engagement;
  workMode: WorkMode;
  location?: string;
  salaryRange?: {
    min?: number;
    max?: number;
    currency?: string;
  };
  skills?: string[];
  tags?: string[];
  status?: OpportunityStatus;
}
