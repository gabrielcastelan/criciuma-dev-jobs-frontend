import { CommonModule } from '@angular/common';
import { Component, Signal, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PaginatedResponse } from '../../../../core/models/pagination.model';
import { Engagement } from '../../enums/engagement.enum';
import { OpportunityStatus } from '../../enums/opportunity-status.enum';
import { WorkMode } from '../../enums/work-mode.enum';
import { Opportunity } from '../../models/opportunity.model';
import { OpportunityService } from '../../services/opportunity.service';

@Component({
  selector: 'app-opportunity-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './opportunity-home.component.html',
  styleUrl: './opportunity-home.component.css',
})
export class OpportunityHomeComponent {
  searchTerm = '';

  private readonly mockData: Opportunity[] = [
    {
      id: 'sample-1',
      title: 'Frontend Angular',
      description: 'Criação de UI responsiva para plataforma B2B.',
      companyName: 'Criciúma Tech',
      engagement: Engagement.FullTime,
      workMode: WorkMode.Remote,
      location: '100% remoto',
      skills: ['Angular', 'TypeScript', 'UI'],
      status: OpportunityStatus.Open,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'sample-2',
      title: 'Designer UI/UX',
      description: 'Design system e prototipação.',
      companyName: 'Design Hub',
      engagement: Engagement.Contract,
      workMode: WorkMode.Hybrid,
      location: 'Criciúma / Híbrido',
      skills: ['Figma', 'Design System'],
      status: OpportunityStatus.Open,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  private readonly opportunitiesState = signal<Opportunity[]>(this.mockData);
  readonly opportunities: Signal<Opportunity[]> = computed(() => this.opportunitiesState());

  constructor(private readonly opportunityService: OpportunityService) {
    this.load();
  }

  async load(): Promise<void> {
    try {
      const response = await this.opportunityService.list({
        search: this.searchTerm || undefined,
      });
      this.opportunitiesState.set(this.mapResponse(response));
    } catch {
      this.opportunitiesState.set(this.mockData);
    }
  }

  onSearchChange(term: string): void {
    this.searchTerm = term;
    this.load();
  }

  private mapResponse(response: Opportunity[] | PaginatedResponse<Opportunity>): Opportunity[] {
    return Array.isArray(response) ? response : response.data;
  }
}
