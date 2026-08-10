import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-table-footer-options',
  templateUrl: './table-footer-options.component.html',
  styleUrls: ['./table-footer-options.component.scss']
})
export class TableFooterOptionsComponent implements OnInit {
  @Input() items: any[] = [];

  constructor() { }

  ngOnInit() {
  }

}
