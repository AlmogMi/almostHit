import { Component, OnInit } from '@angular/core';
import { PathItem } from '@shared/models/path-item.model';



@Component({
  selector: 'app-search-results',
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.scss']
})
export class SearchResultsComponent implements OnInit {
  path: PathItem[] = [
    { value: 'תוצאות חיפוש', isActive: false },
    { value: 'טבלה', isActive: true }
  ];

  constructor() { }

  ngOnInit() {
  }

}
