
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MenuRoute } from './core/models/menu-route.model';
import { DirectionApprovalComponent } from './examples/components/direction-approval/direction-approval.component';
import { SapIntTableComponent } from './examples/components/sap-int/table/sap-int-table.component';
import { SearchResultsComponent } from './examples/components/search-results/search-results.component';
import { ExampleFormsComponent } from './examples/components/forms/example-forms.component';
import { SearchResultTableComponent } from './examples/components/search-results/table/search-result-table.component';
import { AuthGuardService } from './core/services/auth-guard.service';
import { UnauthorizedComponent } from './core/components/unauthorized/unauthorized.component';
import { Role } from './core/enums/role.enum';
import { TilesGridComponent } from '@tiles/components/grid/tiles-grid.component';
import { MessagesComponent } from './examples/components/messages/messages.component';
import { FilesComponent } from './examples/components/files/files.component';
import { OrgUnitsComponent } from './examples/components/org-units/org-units.component';
import { NewSafetyIncidentComponent } from './main/components/new-safety-incident/new-safety-incident.component';
import { SafetyMainComponent } from './main/components/safety-main/safety-main.component';
import { TableOfIncidentsComponent } from './main/components/table-of-incidents/table-of-incidents.component';
import { FixActionComponent } from './main/components/fix-action/fix-action.component';

const routes: MenuRoute[] = [
    {
        path: 'safetyIncidents',
        component: TableOfIncidentsComponent,
        data: {
            label:''
        }
    },

    {
        path: 'safetyIncident',
        component: SafetyMainComponent
    },

    {
        path: 'safetyIncidents/new',
        component: SafetyMainComponent,


    },

    {
        path: 'fixAction',
        component: FixActionComponent
    },

    { path: '**', redirectTo: '/safetyIncidents', pathMatch: 'full' },





    // {
    //   path: 'home',
    //   component: HomeComponent,
    //   canActivate: [AuthGuardService],
    //   data: { label: 'בית', icon: 'icon-iai-home', order: 1, roles: [Role.AppUser, Role.Admins] }
    // },
    // {
    //   path: 'tiles',
    //   component: TilesGridComponent,
    //   canActivate: [AuthGuardService],
    //   data: { label: 'אריחים', icon: 'icon-material-view_compact', order: 2, roles: [Role.AppUser, Role.Admins] }
    // },
    // {
    //   path: 'examples', data: { label: 'דוגמאות', icon: 'icon-material-highlight', order: 2 },
    //   children: [
    //     {
    //       path: 'search-results', component: SearchResultsComponent,
    //       data: { label: 'תוצאות חיפוש', icon: 'icon-iai-search', order: 1 },
    //       children: [
    //         { path: 'table', component: SearchResultTableComponent, data: { label: 'טבלה' } },
    //         { path: '', redirectTo: 'table', pathMatch: 'full' }
    //       ]
    //     },

    //     { path: 'direction-approval', component: DirectionApprovalComponent, data: { label: 'בר התקדמות', icon: 'icon-place', order: 3 } },
    //     { path: 'forms', component: ExampleFormsComponent, data: { label: 'טפסים', icon: 'icon-iai-place', order: 4 } },
    //     {
    //       path: 'admin', component: ExampleFormsComponent,
    //       canActivate: [AuthGuardService],
    //       data: {
    //         label: 'מנהלי מערכת', icon: 'icon-iai-place', order: 5, roles: [Role.Admins]
    //       }
    //     },
    //     { path: 'files', component: FilesComponent, data: { label: 'קבצים', icon: 'icon-file', order: 5 } },
    //     { path: 'messages', component: MessagesComponent, data: { label: 'הודעות', icon: 'icon-place', order: 6 } },
    //     // { path: 'orgunit', component: OrgUnitsComponent, data: { label: 'עץ ארגוני', icon: 'icon-place', order: 7 } },

    //     { path: '', redirectTo: 'sapint', pathMatch: 'full' }
    //   ]
    // },
    // { path: 'sapint', component: SapIntTableComponent, data: { label: 'ממשקי SAP', icon: 'icon-iai-place', order: 2 } },
    // { path: 'unauthorized', component: UnauthorizedComponent, data: { label: 'אינך מורשה', order: -1 } },
    // { path: '', redirectTo: '/home', pathMatch: 'full' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
    exports: [RouterModule]
})
export class AppRoutingModule { }
