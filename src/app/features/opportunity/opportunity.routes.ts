import { Routes } from '@angular/router';

import { OpportunityApplicantsComponent } from './pages/applicants/opportunity-applicants.component';
import { OpportunityDetailComponent } from './pages/detail/opportunity-detail.component';
import { CompanyOpportunitiesComponent } from './pages/company-opportunities/company-opportunities.component';
import { OpportunityHomeComponent } from './pages/home/opportunity-home.component';

export const opportunityRoutes: Routes = [
  {
    path: '',
    component: OpportunityHomeComponent,
  },
  {
    path: 'company/opportunities',
    component: CompanyOpportunitiesComponent,
  },
  {
    path: 'company/opportunities/:id/applicants',
    component: OpportunityApplicantsComponent,
  },
  {
    path: ':id',
    component: OpportunityDetailComponent,
  },
];
