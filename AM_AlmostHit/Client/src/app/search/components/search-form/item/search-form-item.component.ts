import { Component, OnInit, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { SearchItemBase } from '../../../models/search-item.model';
import * as globals from '@shared/data/globals.data';


@Component({
  selector: 'iai-search-form-item',
  templateUrl: './search-form-item.component.html',
  styleUrls: ['./search-form-item.component.scss']
})
export class SearchFormItemComponent implements OnInit {
  @Input() searchItem: SearchItemBase<any>;
  @Input() form: FormGroup;


  he = globals.calendarHebrew;

  // calendarInlineStyle = {
  //   'background-color': '#303d4b',
  //   'color': '#fff',
  //   'width': '170px',
  //   'border-color': '#79808a',
  //   'border-left': 'none',
  //   'border-top-left-radius': '0',
  //   'border-bottom-left-radius': '0'
  // };


  get isValid() { return this.form.controls[this.searchItem.key].valid; }
  constructor() { }

  ngOnInit()
  {

  }

}
