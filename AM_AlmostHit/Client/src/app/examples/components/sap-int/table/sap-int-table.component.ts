
import { SapIntService } from '../../../services/sap-int.service';
import { Component, OnInit, OnDestroy } from '@angular/core';

import { SapInt } from '../../../models/sap-int.model';
import { PathItem } from '@shared/models/path-item.model';

import { Observable, pipe, Subscription } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';

import { Store,select } from '@ngrx/store';
import * as fromSearch from '@search/state';

import { SapIntQuery } from 'app/search/models/sap-int-query.model';
import { InterfaceDirectionUtils } from 'app/search/enums/interface-direction.enum';
import { ExportService } from 'app/examples/services/export.service';



@Component({
  selector: 'example-sap-int-table',
  templateUrl: './sap-int-table.component.html',
  styleUrls: ['./sap-int-table.component.scss']
})
export class SapIntTableComponent implements OnInit, OnDestroy {

  cols: {header: string, field: string}[] = [
    { header: 'תאריך', field: 'Date' },
    { header: 'קבוצת ממשקים', field: 'InterfaceGroup' },
    { header: 'שם הממשק', field: 'InterfaceName' },
    { header: 'תאור הממשק', field: 'InterfaceDesc' },
    { header: 'כיוון הממשק', field: 'InterfaceDirection' },
    { header: 'הסתיימו', field: 'Completed' },
    { header: 'בעיבוד', field: 'InProgress' },
    { header: 'מתעכבים', field: 'Delayed' },
    { header: 'שגויים', field: 'Failed' },
    { header: 'שגויים לא בטיפול', field: 'FailedNotTreated' },
    { header: 'אחראי ממשק', field: 'InterfaceResponsible' },
    { header: 'תחום אחראי', field: 'CategoryResponsible' }
  ];
  expansionCols: {header: string, field: string}[] = [
    { header: 'עדכון אחרון', field: 'LastUpdate' },
    { header: 'OtherProp1', field: 'OtherProp1' },
    { header: 'OtherProp2', field: 'OtherProp2' },
    { header: 'OtherProp3', field: 'OtherProp3' },
    { header: 'OtherProp4', field: 'OtherProp4' },
    { header: 'OtherProp5', field: 'OtherProp5' },
    { header: 'OtherProp6', field: 'OtherProp6' },
  ];

  path: PathItem[] = [
    { value: 'הדפסות', isActive: false },
    { value: 'סוגי הדפסות', isActive: true }
  ];

  settingMenuItems = [ {
    label: 'יצוא לאקסל',
    icon: 'icon-iai-excel',
    command: () => { this.exportToCsv(); }
  }]

  interfaceDirectionUtils = InterfaceDirectionUtils;

  sapInts: SapInt[];
  selectedItems: SapInt[];
  get selectedItem() {
    return (this.selectedItems && this.selectedItems.length > 0) ?
    this.selectedItems[0] :
    null;
  }
  searchParams: SapIntQuery = {};
  subscriptions: Subscription[] = [];


  frmCreateVisible = false;
  frmUpdateVisible = false;
  frmDeleteVisible = false;

  constructor(private sapIntService: SapIntService,
    private storeSearch: Store<fromSearch.State>,
    private exportService: ExportService
  ) { }

  ngOnInit() {
    this.loadData();
    this.subscriptions.push(
      this.storeSearch.pipe(select(fromSearch.getSearchFormResultQuery)).subscribe(resultQuery =>
        {
          this.searchParams = resultQuery;
          this.loadData();
        }
      )
    );
  }

  loadData() {
    this.sapIntService.getSapInts(this.searchParams)
    .subscribe(
      data => this.sapInts = data
    );
  }


// region Forms
  openCreateForm() {
    this.frmCreateVisible = true;
  }

  openUpdateForm(item: SapInt) {
    this.selectedItems = [ item ];
    this.frmUpdateVisible = true;
  }

  openDeleteForm(item: SapInt) {
    this.selectedItems = [ item ];
    this.frmDeleteVisible = true;
  }

  closeForm() {
    this.frmCreateVisible = false;
    this.frmUpdateVisible = false;
    this.frmDeleteVisible = false;
  }

// endregion

  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }

  exportToCsv() {
    console.log("exportToCsv", this.sapInts);
    this.exportService.exportToCsv(this.sapInts, "ממשקי SAP");
  }
}
