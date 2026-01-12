import { Injectable } from '@angular/core';

import { HttpService } from '../../../core/services/http.service';
import { PaginatedResponse } from '../../../core/models/pagination.model';
import { ApplicationStatus } from '../enums/application-status.enum';
import { Application, ApplicantSummary } from '../models/application.model';
import { Opportunity } from '../models/opportunity.model';
import { OpportunityRequestDto } from '../dtos/opportunity-request.dto';

@Injectable({ providedIn: 'root' })
export class OpportunityService {
  constructor(private readonly http: HttpService) {}

  list(params?: { search?: string; page?: number; pageSize?: number }) {
    const query = new URLSearchParams(
      Object.entries(params ?? {}).reduce<Record<string, string>>((acc, [k, v]) => {
        if (v !== undefined && v !== null) acc[k] = String(v);
        return acc;
      }, {})
    ).toString();
    return this.http.get<PaginatedResponse<Opportunity> | Opportunity[]>(
      `/opportunities${query ? `?${query}` : ''}`
    );
  }

  detail(id: string) {
    return this.http.get<Opportunity>(`/opportunities/${id}`);
  }

  create(payload: OpportunityRequestDto) {
    return this.http.post<Opportunity, OpportunityRequestDto>('/opportunities', payload);
  }

  update(id: string, payload: OpportunityRequestDto) {
    return this.http.put<Opportunity, OpportunityRequestDto>(`/opportunities/${id}`, payload);
  }

  listMine() {
    return this.http.get<Opportunity[]>(`/companies/me/opportunities`);
  }

  listApplicants(opportunityId: string) {
    return this.http.get<ApplicantSummary[]>(
      `/companies/me/opportunities/${opportunityId}/applications`
    );
  }

  updateApplicationStatus(applicationId: string, status: ApplicationStatus) {
    return this.http.patch<Application, { status: ApplicationStatus }>(`/applications/${applicationId}`, {
      status
    });
  }

  apply(opportunityId: string, message?: string) {
    return this.http.post<Application, { opportunityId: string; message?: string }>(
      '/applications',
      { opportunityId, message }
    );
  }
}

