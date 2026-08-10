import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PrimengSharedModule } from '../primeng-shared.module';

import { ThumbnailComponent } from './components/thumbnail/thumbnail.component';
import { PillBadgeComponent } from './components/pill-badge/pill-badge.component';
import { UserRequestComponent } from './components/user-request/user-request.component';
import { TreeComponent } from './components/tree/tree.component'
import { DoughnutChartComponent } from './components/doughnut-chart/doughnut-chart.component'
import { TableFooterOptionsComponent } from './components/table-footer-options/table-footer-options.component';
import { TabsComponent } from './components/tabs/tabs.component';

import { BracketEllipsisDirective } from './directives/bracket-ellipsis.directive';
import { CalendarCellClassDirective } from './directives/calendar-cell-class.directive';
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';
import { MomentPipe } from '@shared/pipes/moment.pipe';
import { DateRangeValidator } from './directives/daterange-validator.directive';


@NgModule({
  declarations: [
    ThumbnailComponent,
    BracketEllipsisDirective,
    CalendarCellClassDirective,
    PillBadgeComponent,
    UserRequestComponent,
    TreeComponent,
    DoughnutChartComponent,
    TableFooterOptionsComponent,
    BreadcrumbComponent,
    TabsComponent,
    MomentPipe,
    DateRangeValidator
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PrimengSharedModule
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ThumbnailComponent,
    PillBadgeComponent,
    UserRequestComponent,
    TreeComponent,
    BracketEllipsisDirective,
    CalendarCellClassDirective,
    DoughnutChartComponent,
    TableFooterOptionsComponent,
    BreadcrumbComponent,
    TabsComponent,
    MomentPipe,
    DateRangeValidator
  ]
})
export class SharedModule { }
