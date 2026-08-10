import { Component, OnInit } from '@angular/core';
import { sapIntSearchResults } from './search-results.data';
import * as moment from 'moment';
import { PathItem } from '@shared/models/path-item.model';
import { SapInt } from '../../../models/sap-int.model';

@Component({
  selector: 'example-search-result-table',
  templateUrl: './search-result-table.component.html',
  styleUrls: ['./search-result-table.component.scss']
})
export class SearchResultTableComponent implements OnInit {
  searchResults = sapIntSearchResults.map(i => {
    i.Date = moment(i.Date).format('DD.MM.YY');
    i.hasError = i.InProgress < 0;
    return i;
  });
  cols: {header: string, field: string}[] = [];
  selectedItems: SapInt[] = [];

  path: PathItem[] = [
    { value: 'הדפסות', isActive: false },
    { value: 'טבלה', isActive: true }
  ];

  frmUpdateVisible = false;

  constructor() { }

  ngOnInit() {
    this.cols= [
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
  }


  openUpdateFrm() {
    this.frmUpdateVisible = true;
  }

  closeUpdateFrm() {
    this.frmUpdateVisible = false;
   }

}
