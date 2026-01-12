import { CommonModule } from '@angular/common';
import { Component, Signal, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Opportunity } from '../../models/opportunity.model';
import { OpportunityService } from '../../services/opportunity.service';

@Component({
  selector: 'app-company-opportunities',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './company-opportunities.component.html',
  styleUrl: './company-opportunities.component.css',
})
export class CompanyOpportunitiesComponent {
  private readonly opportunitiesState = signal<Opportunity[]>([]);
  readonly opportunities: Signal<Opportunity[]> = computed(() => this.opportunitiesState());

  constructor(private readonly opportunityService: OpportunityService) {
    this.load();
  }

  async load(): Promise<void> {
    try {
      const data = await this.opportunityService.listMine();
      this.opportunitiesState.set(data);
    } catch {
      this.opportunitiesState.set([]);
    }
  }
}
