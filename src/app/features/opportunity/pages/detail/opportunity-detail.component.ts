import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { Engagement } from '../../enums/engagement.enum';
import { OpportunityStatus } from '../../enums/opportunity-status.enum';
import { WorkMode } from '../../enums/work-mode.enum';
import { Opportunity } from '../../models/opportunity.model';
import { OpportunityService } from '../../services/opportunity.service';
import { UiButtonComponent } from '../../../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-opportunity-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, UiButtonComponent],
  templateUrl: './opportunity-detail.component.html',
  styleUrl: './opportunity-detail.component.css',
})
export class OpportunityDetailComponent {
  private readonly route = inject(ActivatedRoute);

  opportunity?: Opportunity;
  loading = true;
  applyMessage = '';

  constructor(private readonly opportunityService: OpportunityService) {
    this.load();
  }

  async load(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    try {
      this.opportunity = await this.opportunityService.detail(id);
    } catch {
      this.opportunity = this.sample();
    } finally {
      this.loading = false;
    }
  }

  async apply(): Promise<void> {
    if (!this.opportunity) return;
    await this.opportunityService.apply(this.opportunity.id, this.applyMessage);
    // TODO: Placeholder para feedback; em app real exibir toast/snackbar
    this.applyMessage = 'Candidatura enviada!';
  }

  private sample(): Opportunity {
    return {
      id: 'sample',
      title: 'Frontend Angular',
      description: 'Criação de UI responsiva para plataforma B2B.',
      companyName: 'Criciúma Tech',
      engagement: Engagement.FullTime,
      workMode: WorkMode.Remote,
      location: 'Remoto',
      skills: ['Angular', 'TypeScript', 'UI'],
      status: OpportunityStatus.Open,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }
}
