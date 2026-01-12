import { CommonModule } from '@angular/common';
import { Component, Signal, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ApplicationStatus } from '../../enums/application-status.enum';
import { ApplicantSummary } from '../../models/application.model';
import { OpportunityService } from '../../services/opportunity.service';

@Component({
  selector: 'app-opportunity-applicants',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './opportunity-applicants.component.html',
  styleUrl: './opportunity-applicants.component.css',
})
export class OpportunityApplicantsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly applicantsState = signal<ApplicantSummary[]>([]);
  readonly applicants: Signal<ApplicantSummary[]> = computed(() => this.applicantsState());

  readonly statuses = Object.values(ApplicationStatus);

  constructor(private readonly opportunityService: OpportunityService) {
    this.load();
  }

  async load(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    try {
      const data = await this.opportunityService.listApplicants(id);
      this.applicantsState.set(data);
    } catch {
      this.applicantsState.set([]);
    }
  }

  async setStatus(applicationId: string, status: ApplicationStatus): Promise<void> {
    await this.opportunityService.updateApplicationStatus(applicationId, status);
    this.applicantsState.update((list) =>
      list.map((item) => (item.applicationId === applicationId ? { ...item, status } : item))
    );
  }

  onStatusChange(applicationId: string, statusValue: string): void {
    this.setStatus(applicationId, statusValue as ApplicationStatus);
  }
}
